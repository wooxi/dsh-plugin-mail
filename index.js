/**
 * dsh-plugin-mail
 *
 * Unified multi-account IMAP/SMTP mail plugin for DSH:
 * - Supports QQ Mail, Gmail, 163, Outlook, and custom IMAP/SMTP servers.
 * - Exposes 5 model tools via `@deepseek-ai/dsh-tools` (`mail_accounts`,
 *   `mail_list`, `mail_read`, `mail_manage`, `mail_send`) with approval gates
 *   for sending and permanent deletion.
 * - Exposes `/api/dsh/mail` under DSH's authenticated Fetch router for the
 *   native Settings UI card.
 */
import { MAIL_PRESETS } from './src/presets.js'
import {
  deleteAccount,
  findAccountRaw,
  listPublicAccounts,
  recordTestResult,
  upsertAccount,
} from './src/store.js'
import {
  listFolders,
  listMessages,
  manageMessages,
  readMessage,
  sendMail,
  testAccountConnection,
} from './src/mail-service.js'

export const name = 'mail'
export const inject = ['connection', 'tools']

const ROUTE = '/api/dsh/mail'

async function requireApproval(ctx, exec, toolName, reasonZh, reasonEn) {
  const approval = typeof ctx.get === 'function' ? ctx.get('approval') : ctx.approval
  if (!approval || typeof approval.request !== 'function') {
    throw new Error('当前环境未加载审批服务，无法执行该敏感操作')
  }
  if (!exec?.agent) {
    throw new Error('当前调用缺少 Agent 上下文，无法发起审批请求')
  }
  const outcome = await approval.request({
    agent: exec.agent,
    toolName,
    ...(exec.callId !== undefined ? { callId: exec.callId } : {}),
    reason: reasonZh,
    displayReason: { en: reasonEn, zh: reasonZh },
    ...(exec.signal ? { signal: exec.signal } : {}),
  })
  if (outcome === 'allowed-once') return true
  if (outcome === 'cancelled') {
    exec.signal?.throwIfAborted?.()
  }
  throw new Error(`操作未获批准 (${outcome})`)
}

async function resolveEnabledAccount(identifier) {
  const acc = await findAccountRaw(identifier)
  if (!acc) {
    throw new Error(
      identifier
        ? `未找到邮箱账号 "${identifier}"，请先在「设置 → 邮箱」中添加`
        : '尚未配置任何可用邮箱账号，请先在「设置 → 邮箱」中添加',
    )
  }
  if (acc.enabled === false) {
    throw new Error(`邮箱账号 "${acc.alias}" 已被停用`)
  }
  return acc
}

export function apply(ctx) {
  // 1. Model Tools
  ctx.tools.register({
    name: 'mail_accounts',
    description:
      'List configured email accounts (QQ Mail, Gmail, 163, Outlook, custom IMAP/SMTP). Optionally pass an account alias/email to inspect its folders and unread counts.',
    parameters: {
      type: 'object',
      properties: {
        account: {
          type: 'string',
          description: 'Optional account alias, id, or email address to also list its mailbox folders.',
        },
      },
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
    },
    presentCall: (args) => ({
      card: 'generic',
      kind: 'read',
      title: args.account ? `查看邮箱与文件夹 · ${args.account}` : '查看已配置邮箱',
    }),
    async execute(args) {
      const accounts = await listPublicAccounts()
      let folders = null
      if (args.account) {
        const acc = await resolveEnabledAccount(args.account)
        folders = await listFolders(acc)
      }
      return { accounts, ...(folders ? { folders } : {}) }
    },
  })

  ctx.tools.register({
    name: 'mail_list',
    description:
      'List or search email summaries in a mailbox folder (newest first). Returns uid, subject, from, date, flags, and hasAttachments.',
    parameters: {
      type: 'object',
      properties: {
        account: { type: 'string', description: 'Account alias, id, or email. Omit to use the first enabled account.' },
        folder: { type: 'string', description: 'Mailbox folder path, defaults to INBOX.' },
        unreadOnly: { type: 'boolean', description: 'Only return unread messages.' },
        query: { type: 'string', description: 'Search keyword matched against subject, sender, or body.' },
        from: { type: 'string', description: 'Filter by sender address or name.' },
        since: { type: 'string', description: 'ISO date string (e.g. 2026-12-01) for messages on/after this date.' },
        before: { type: 'string', description: 'ISO date string for messages before this date.' },
        limit: { type: 'number', description: 'Max messages per page (1-50, default 20).' },
        page: { type: 'number', description: '1-based page number (default 1).' },
      },
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
    },
    presentCall: (args) => ({
      card: 'generic',
      kind: 'search',
      title: `检索邮件 · ${args.account || '默认邮箱'} / ${args.folder || 'INBOX'}${args.query ? ` (${args.query})` : ''}`,
    }),
    async execute(args) {
      const acc = await resolveEnabledAccount(args.account)
      const res = await listMessages(acc, args)
      return { account: acc.alias, email: acc.email, ...res }
    },
  })

  ctx.tools.register({
    name: 'mail_read',
    description:
      'Read the full content of a single email by UID (HTML is cleaned to plain text). Optionally save attachments to a local directory.',
    parameters: {
      type: 'object',
      properties: {
        account: { type: 'string', description: 'Account alias, id, or email. Omit for default enabled account.' },
        folder: { type: 'string', description: 'Mailbox folder path, defaults to INBOX.' },
        uid: { type: 'number', description: 'Numeric message UID from mail_list.' },
        saveAttachmentsDir: {
          type: 'string',
          description: 'Optional absolute directory path to save email attachments to.',
        },
        maxBodyChars: { type: 'number', description: 'Max body characters to return (default 12000).' },
      },
      required: ['uid'],
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
    },
    presentCall: (args) => ({
      card: 'generic',
      kind: 'read',
      title: `读取邮件正文 · ${args.account || '默认邮箱'} #${args.uid}`,
    }),
    async execute(args) {
      const acc = await resolveEnabledAccount(args.account)
      const res = await readMessage(acc, args)
      return { account: acc.alias, email: acc.email, ...res }
    },
  })

  ctx.tools.register({
    name: 'mail_manage',
    description:
      'Manage email flags or move/delete messages: mark_read, mark_unread, flag, unflag, move, trash, or delete (permanent).',
    parameters: {
      type: 'object',
      properties: {
        account: { type: 'string', description: 'Account alias, id, or email.' },
        folder: { type: 'string', description: 'Source mailbox folder, defaults to INBOX.' },
        uids: {
          type: 'array',
          items: { type: 'number' },
          description: 'Message UIDs to operate on.',
        },
        action: {
          type: 'string',
          enum: ['mark_read', 'mark_unread', 'flag', 'unflag', 'move', 'trash', 'delete'],
          description: 'Operation to perform.',
        },
        targetFolder: { type: 'string', description: 'Destination folder path when action is move.' },
      },
      required: ['uids', 'action'],
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
    },
    presentCall: (args) => ({
      card: 'generic',
      title: `管理邮件 (${args.action}) · ${args.uids?.length ?? 0} 封`,
    }),
    async execute(args, exec) {
      const acc = await resolveEnabledAccount(args.account)
      if (acc.readOnly && ['move', 'trash', 'delete'].includes(args.action)) {
        throw new Error(`邮箱 "${acc.alias}" 已开启只读保护，禁止移动或删除邮件`)
      }
      if (args.action === 'delete') {
        await requireApproval(
          ctx,
          exec,
          'mail_manage',
          `永久删除 ${acc.email} (${args.folder || 'INBOX'}) 中的 ${args.uids.length} 封邮件`,
          `Permanently delete ${args.uids.length} message(s) in ${acc.email}`,
        )
      }
      const res = await manageMessages(acc, args)
      return { account: acc.alias, ...res }
    },
  })

  ctx.tools.register({
    name: 'mail_send',
    description:
      'Send an email or save it as a draft via SMTP/IMAP. Sending requires user approval.',
    parameters: {
      type: 'object',
      properties: {
        account: { type: 'string', description: 'Sender account alias, id, or email.' },
        to: { type: 'string', description: 'Recipient email address(es), comma-separated.' },
        cc: { type: 'string', description: 'CC recipient(s), comma-separated.' },
        bcc: { type: 'string', description: 'BCC recipient(s), comma-separated.' },
        subject: { type: 'string', description: 'Email subject line.' },
        text: { type: 'string', description: 'Plain text email body.' },
        html: { type: 'string', description: 'Optional HTML email body.' },
        inReplyTo: { type: 'string', description: 'Message-ID being replied to.' },
        attachments: {
          type: 'array',
          items: { type: 'string' },
          description: 'Optional list of local file paths to attach.',
        },
        draftOnly: { type: 'boolean', description: 'If true, save to Drafts folder instead of sending.' },
      },
      required: ['to', 'subject'],
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
    },
    presentCall: (args) => ({
      card: 'generic',
      title: `${args.draftOnly ? '保存邮件草稿' : '发送邮件'} → ${args.to}`,
    }),
    async execute(args, exec) {
      const acc = await resolveEnabledAccount(args.account)
      if (acc.readOnly && !args.draftOnly) {
        throw new Error(`邮箱 "${acc.alias}" 已开启只读保护，禁止直接发信（仅允许 draftOnly 存草稿）`)
      }
      if (!args.draftOnly) {
        const preview = (args.text || args.html || '').replace(/\s+/g, ' ').slice(0, 100)
        await requireApproval(
          ctx,
          exec,
          'mail_send',
          `使用 ${acc.email} 发送邮件给 ${args.to}\n主题: ${args.subject}\n摘要: ${preview}`,
          `Send email from ${acc.email} to ${args.to} — Subject: ${args.subject}`,
        )
      }
      const res = await sendMail(acc, args)
      return { account: acc.alias, from: acc.email, ...res }
    },
  })

  // 2. Authenticated Web API for Settings UI
  async function handleHttp(req) {
    if (req.method === 'GET') {
      const accounts = await listPublicAccounts()
      return Response.json({ presets: Object.values(MAIL_PRESETS), accounts })
    }

    let body
    try {
      body = await req.json()
    } catch {
      return Response.json({ error: '请求体必须是合法 JSON' }, { status: 400 })
    }

    try {
      switch (body?.action) {
        case 'save': {
          const account = await upsertAccount(body.account || {})
          return Response.json({ ok: true, account })
        }
        case 'delete': {
          const deleted = await deleteAccount(String(body.id || ''))
          if (!deleted) return Response.json({ error: '未找到该账号' }, { status: 404 })
          return Response.json({ ok: true })
        }
        case 'test': {
          const raw = await findAccountRaw(body.id)
          if (!raw) return Response.json({ error: '未找到该账号' }, { status: 404 })
          const result = await testAccountConnection(raw)
          const account = await recordTestResult(raw.id, result)
          return Response.json({ ok: result.ok, result, account })
        }
        case 'folders': {
          const raw = await findAccountRaw(body.id)
          if (!raw) return Response.json({ error: '未找到该账号' }, { status: 404 })
          const folders = await listFolders(raw)
          return Response.json({ ok: true, folders })
        }
        default:
          return Response.json({ error: `未知操作: ${body?.action}` }, { status: 400 })
      }
    } catch (err) {
      return Response.json({ error: err?.message || String(err) }, { status: 400 })
    }
  }

  ctx.effect(
    () =>
      ctx.connection.fetch.register({
        path: ROUTE,
        methods: ['GET', 'POST'],
        requestBody: 'buffered',
        fetch: handleHttp,
      }),
    'mail: /api/dsh/mail',
  )
}
