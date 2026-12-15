import { ImapFlow } from 'imapflow'
import { simpleParser } from 'mailparser'
import { htmlToText } from 'html-to-text'
import nodemailer from 'nodemailer'
import { mkdir, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { resolveAccountConfig } from './presets.js'

function createImapClient(rawAccount) {
  const acc = resolveAccountConfig(rawAccount)
  if (!acc.imapHost) throw new Error(`账号 ${acc.alias} 未配置 IMAP 服务器地址`)
  const client = new ImapFlow({
    host: acc.imapHost,
    port: acc.imapPort,
    secure: acc.imapSecure,
    auth: {
      user: acc.username || acc.email,
      pass: acc.password,
    },
    logger: false,
    ...(acc.proxyUrl ? { proxy: acc.proxyUrl } : {}),
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 25000,
    clientInfo: {
      name: 'dsh-plugin-mail',
      version: '0.1.0',
    },
  })
  // Prevent background/post-logout socket timeouts from crashing the host process
  client.on('error', () => {})
  return client
}

function createSmtpTransporter(rawAccount) {
  const acc = resolveAccountConfig(rawAccount)
  if (!acc.smtpHost) throw new Error(`账号 ${acc.alias} 未配置 SMTP 服务器地址`)
  return nodemailer.createTransport({
    host: acc.smtpHost,
    port: acc.smtpPort,
    secure: acc.smtpSecure,
    auth: {
      user: acc.username || acc.email,
      pass: acc.password,
    },
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 25000,
  })
}

async function withImap(rawAccount, fn) {
  const client = createImapClient(rawAccount)
  await client.connect()
  try {
    return await fn(client)
  } finally {
    await client.logout().catch(() => client.close())
  }
}

function formatAddressList(list) {
  if (!Array.isArray(list)) return ''
  return list
    .map((item) => (item.name ? `${item.name} <${item.address}>` : item.address || ''))
    .filter(Boolean)
    .join(', ')
}

function hasAttachmentParts(node) {
  if (!node || typeof node !== 'object') return false
  if (node.disposition === 'attachment') return true
  if (Array.isArray(node.childNodes)) {
    return node.childNodes.some((child) => hasAttachmentParts(child))
  }
  return false
}

export async function testAccountConnection(rawAccount) {
  const result = {
    ok: false,
    imap: { ok: false, error: null, total: 0, unseen: 0 },
    smtp: { ok: false, error: null },
    testedAt: new Date().toISOString(),
  }

  try {
    await withImap(rawAccount, async (client) => {
      const status = await client.status('INBOX', { messages: true, unseen: true })
      result.imap = {
        ok: true,
        error: null,
        total: status.messages ?? 0,
        unseen: status.unseen ?? 0,
      }
    })
  } catch (err) {
    result.imap.error = err?.responseText || err?.message || String(err)
  }

  try {
    const transporter = createSmtpTransporter(rawAccount)
    await transporter.verify()
    result.smtp = { ok: true, error: null }
  } catch (err) {
    result.smtp.error = err?.message || String(err)
  }

  result.ok = result.imap.ok && result.smtp.ok
  return result
}

export async function listFolders(rawAccount) {
  return withImap(rawAccount, async (client) => {
    const folders = await client.list({ statusQuery: { messages: true, unseen: true } })
    return folders.map((f) => ({
      path: f.path,
      name: f.name,
      specialUse: f.specialUse || null,
      messages: f.status?.messages ?? null,
      unseen: f.status?.unseen ?? null,
    }))
  })
}

export async function listMessages(rawAccount, opts = {}) {
  const folder = opts.folder || 'INBOX'
  const limit = Math.min(Math.max(Number(opts.limit || 20), 1), 50)
  const page = Math.max(Number(opts.page || 1), 1)

  return withImap(rawAccount, async (client) => {
    const lock = await client.getMailboxLock(folder)
    try {
      const query = {}
      if (opts.unreadOnly) query.seen = false
      if (opts.from) query.from = String(opts.from)
      if (opts.since) query.since = new Date(opts.since)
      if (opts.before) query.before = new Date(opts.before)
      if (opts.query) {
        query.or = [
          { subject: String(opts.query) },
          { from: String(opts.query) },
          { body: String(opts.query) },
        ]
      }

      const uids = await client.search(Object.keys(query).length ? query : { all: true }, { uid: true })
      const total = uids.length
      if (total === 0) {
        return { folder, total: 0, page, limit, messages: [] }
      }

      // Newest first
      const sorted = [...uids].sort((a, b) => b - a)
      const start = (page - 1) * limit
      const slice = sorted.slice(start, start + limit)
      if (slice.length === 0) {
        return { folder, total, page, limit, messages: [] }
      }

      const messages = []
      for await (const msg of client.fetch(
        slice,
        { uid: true, flags: true, envelope: true, bodyStructure: true, size: true },
        { uid: true },
      )) {
        const flags = Array.from(msg.flags || [])
        messages.push({
          uid: msg.uid,
          subject: msg.envelope?.subject || '(无主题)',
          from: formatAddressList(msg.envelope?.from),
          to: formatAddressList(msg.envelope?.to),
          date: msg.envelope?.date ? new Date(msg.envelope.date).toISOString() : null,
          seen: flags.includes('\\Seen'),
          flagged: flags.includes('\\Flagged'),
          hasAttachments: hasAttachmentParts(msg.bodyStructure),
          size: msg.size ?? 0,
        })
      }

      messages.sort((a, b) => b.uid - a.uid)
      return { folder, total, page, limit, messages }
    } finally {
      lock.release()
    }
  })
}

export async function readMessage(rawAccount, opts = {}) {
  const folder = opts.folder || 'INBOX'
  const uid = Number(opts.uid)
  if (!Number.isInteger(uid) || uid <= 0) throw new Error('uid 必须是正整数')
  const maxBodyChars = Math.min(Math.max(Number(opts.maxBodyChars || 12000), 500), 50000)

  return withImap(rawAccount, async (client) => {
    const lock = await client.getMailboxLock(folder)
    try {
      const msg = await client.fetchOne(
        uid,
        { uid: true, flags: true, source: true },
        { uid: true },
      )
      if (!msg) throw new Error(`未找到 UID=${uid} 的邮件`)

      const parsed = await simpleParser(msg.source)
      let bodyText = (parsed.text || '').trim()
      if (!bodyText && parsed.html) {
        bodyText = htmlToText(parsed.html, {
          wordwrap: false,
          selectors: [
            { selector: 'img', format: 'skip' },
            { selector: 'style', format: 'skip' },
            { selector: 'script', format: 'skip' },
          ],
        }).trim()
      }

      let truncated = false
      if (bodyText.length > maxBodyChars) {
        bodyText = bodyText.slice(0, maxBodyChars) + '\n\n...[正文过长已截断]'
        truncated = true
      }

      const attachments = []
      const saveDir = opts.saveAttachmentsDir
      if (saveDir && Array.isArray(parsed.attachments) && parsed.attachments.length > 0) {
        await mkdir(saveDir, { recursive: true })
      }

      for (const att of parsed.attachments || []) {
        const safeName = basename(att.filename || `attachment-${attachments.length + 1}`)
        let savedPath = null
        if (saveDir) {
          savedPath = join(saveDir, safeName)
          await writeFile(savedPath, att.content)
        }
        attachments.push({
          filename: safeName,
          contentType: att.contentType,
          size: att.size,
          savedPath,
        })
      }

      const flags = Array.from(msg.flags || [])
      return {
        folder,
        uid: msg.uid,
        messageId: parsed.messageId || null,
        subject: parsed.subject || '(无主题)',
        from: parsed.from?.text || '',
        to: parsed.to?.text || '',
        cc: parsed.cc?.text || '',
        date: parsed.date ? parsed.date.toISOString() : null,
        seen: flags.includes('\\Seen'),
        flagged: flags.includes('\\Flagged'),
        body: bodyText || '(空正文)',
        truncated,
        attachments,
      }
    } finally {
      lock.release()
    }
  })
}

async function resolveSpecialFolder(client, specialUse, fallbacks) {
  const list = await client.list()
  const bySpecial = list.find((f) => f.specialUse === specialUse)
  if (bySpecial) return bySpecial.path
  const byName = list.find((f) =>
    fallbacks.some((name) => f.path.toLowerCase() === name.toLowerCase() || f.name.toLowerCase() === name.toLowerCase()),
  )
  return byName?.path || null
}

export async function manageMessages(rawAccount, opts = {}) {
  const folder = opts.folder || 'INBOX'
  const uids = Array.isArray(opts.uids) ? opts.uids.map(Number).filter((n) => Number.isInteger(n) && n > 0) : []
  if (uids.length === 0) throw new Error('uids 不能为空')

  return withImap(rawAccount, async (client) => {
    const lock = await client.getMailboxLock(folder)
    try {
      switch (opts.action) {
        case 'mark_read':
          await client.messageFlagsAdd(uids, ['\\Seen'], { uid: true })
          return { action: 'mark_read', count: uids.length }
        case 'mark_unread':
          await client.messageFlagsRemove(uids, ['\\Seen'], { uid: true })
          return { action: 'mark_unread', count: uids.length }
        case 'flag':
          await client.messageFlagsAdd(uids, ['\\Flagged'], { uid: true })
          return { action: 'flag', count: uids.length }
        case 'unflag':
          await client.messageFlagsRemove(uids, ['\\Flagged'], { uid: true })
          return { action: 'unflag', count: uids.length }
        case 'move': {
          if (!opts.targetFolder) throw new Error('move 操作必须提供 targetFolder')
          await client.messageMove(uids, opts.targetFolder, { uid: true })
          return { action: 'move', targetFolder: opts.targetFolder, count: uids.length }
        }
        case 'trash': {
          const trashPath = await resolveSpecialFolder(client, '\\Trash', ['Trash', 'Deleted Messages', '已删除'])
          if (!trashPath) throw new Error('未找到垃圾箱文件夹，请改用 move 指定目标文件夹')
          await client.messageMove(uids, trashPath, { uid: true })
          return { action: 'trash', targetFolder: trashPath, count: uids.length }
        }
        case 'delete':
          await client.messageDelete(uids, { uid: true })
          return { action: 'delete', count: uids.length }
        default:
          throw new Error(`不支持的操作: ${opts.action}`)
      }
    } finally {
      lock.release()
    }
  })
}

export async function sendMail(rawAccount, opts = {}) {
  const acc = resolveAccountConfig(rawAccount)
  const fromHeader = acc.displayName ? `"${acc.displayName.replace(/"/g, '')}" <${acc.email}>` : acc.email
  const mailOptions = {
    from: fromHeader,
    to: opts.to,
    cc: opts.cc || undefined,
    bcc: opts.bcc || undefined,
    subject: opts.subject,
    text: opts.text || undefined,
    html: opts.html || undefined,
    inReplyTo: opts.inReplyTo || undefined,
    references: opts.references || undefined,
    attachments: Array.isArray(opts.attachments)
      ? opts.attachments.map((p) => ({ path: String(p) }))
      : undefined,
  }

  if (opts.draftOnly) {
    const MailComposer = nodemailer.createTransport({ streamTransport: true, newline: 'unix', buffer: true })
    const composed = await MailComposer.sendMail(mailOptions)
    return withImap(rawAccount, async (client) => {
      const draftsPath = await resolveSpecialFolder(client, '\\Drafts', ['Drafts', '草稿箱'])
      if (!draftsPath) throw new Error('未找到草稿箱文件夹')
      const appended = await client.append(draftsPath, composed.message, ['\\Draft', '\\Seen'])
      return { draftOnly: true, folder: draftsPath, uid: appended?.uid ?? null }
    })
  }

  const transporter = createSmtpTransporter(rawAccount)
  const info = await transporter.sendMail(mailOptions)
  return {
    draftOnly: false,
    messageId: info.messageId,
    accepted: info.accepted,
    rejected: info.rejected,
  }
}
