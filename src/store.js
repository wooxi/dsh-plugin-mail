import { chmod, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

function mailDir() {
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(dshHome, 'mail')
}

export function accountsFilePath() {
  return join(mailDir(), 'accounts.json')
}

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true, mode: 0o700 })
  await chmod(dir, 0o700).catch(() => {})
}

export async function readAccountsRaw() {
  try {
    const raw = await readFile(accountsFilePath(), 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed?.accounts) ? parsed.accounts : []
  } catch (err) {
    if (err && err.code === 'ENOENT') return []
    throw err
  }
}

async function writeAccountsRaw(accounts) {
  const file = accountsFilePath()
  const dir = dirname(file)
  await ensureDir(dir)
  const tmp = `${file}.tmp.${process.pid}`
  await writeFile(tmp, JSON.stringify({ version: 1, accounts }, null, 2), { mode: 0o600 })
  await chmod(tmp, 0o600).catch(() => {})
  await rename(tmp, file)
}

export function sanitizeAccount(acc) {
  return {
    id: acc.id,
    alias: acc.alias,
    preset: acc.preset || 'custom',
    email: acc.email,
    username: acc.username || acc.email,
    displayName: acc.displayName || acc.alias || acc.email,
    enabled: acc.enabled !== false,
    readOnly: Boolean(acc.readOnly),
    proxyUrl: acc.proxyUrl || '',
    imapHost: acc.imapHost || '',
    imapPort: acc.imapPort ?? 993,
    imapSecure: acc.imapSecure !== false,
    smtpHost: acc.smtpHost || '',
    smtpPort: acc.smtpPort ?? 465,
    smtpSecure: acc.smtpSecure !== false,
    hasPassword: Boolean(acc.password),
    lastTest: acc.lastTest ?? null,
    updatedAt: acc.updatedAt ?? null,
  }
}

export async function listPublicAccounts() {
  const accounts = await readAccountsRaw()
  return accounts.map(sanitizeAccount)
}

export async function findAccountRaw(identifier) {
  const accounts = await readAccountsRaw()
  if (!identifier) {
    return accounts.find((a) => a.enabled !== false) ?? null
  }
  const needle = String(identifier).trim().toLowerCase()
  return (
    accounts.find(
      (a) =>
        a.id.toLowerCase() === needle ||
        (a.alias && a.alias.toLowerCase() === needle) ||
        (a.email && a.email.toLowerCase() === needle),
    ) ?? null
  )
}

export async function upsertAccount(input) {
  const accounts = await readAccountsRaw()
  const id = input.id ? String(input.id).trim() : randomUUID().slice(0, 8)
  const idx = accounts.findIndex((a) => a.id === id)
  const existing = idx >= 0 ? accounts[idx] : null

  const email = String(input.email ?? existing?.email ?? '').trim()
  if (!email) throw new Error('邮箱地址不能为空')

  const alias = String(input.alias ?? existing?.alias ?? email.split('@')[0]).trim()
  const password =
    typeof input.password === 'string' && input.password.length > 0
      ? input.password
      : existing?.password ?? ''

  if (!password) throw new Error('首次添加必须填写授权码或密码')

  const record = {
    id,
    alias,
    preset: input.preset ?? existing?.preset ?? 'custom',
    email,
    username: String(input.username ?? existing?.username ?? email).trim() || email,
    displayName: String(input.displayName ?? existing?.displayName ?? alias).trim() || alias,
    password,
    enabled: input.enabled !== undefined ? Boolean(input.enabled) : existing?.enabled !== false,
    readOnly: input.readOnly !== undefined ? Boolean(input.readOnly) : Boolean(existing?.readOnly),
    proxyUrl: String(input.proxyUrl ?? existing?.proxyUrl ?? '').trim(),
    imapHost: String(input.imapHost ?? existing?.imapHost ?? '').trim(),
    imapPort: Number(input.imapPort ?? existing?.imapPort ?? 993),
    imapSecure: input.imapSecure !== undefined ? Boolean(input.imapSecure) : existing?.imapSecure !== false,
    smtpHost: String(input.smtpHost ?? existing?.smtpHost ?? '').trim(),
    smtpPort: Number(input.smtpPort ?? existing?.smtpPort ?? 465),
    smtpSecure: input.smtpSecure !== undefined ? Boolean(input.smtpSecure) : existing?.smtpSecure !== false,
    lastTest: existing?.lastTest ?? null,
    updatedAt: new Date().toISOString(),
  }

  if (idx >= 0) accounts[idx] = record
  else accounts.push(record)

  await writeAccountsRaw(accounts)
  return sanitizeAccount(record)
}

export async function deleteAccount(id) {
  const accounts = await readAccountsRaw()
  const next = accounts.filter((a) => a.id !== id)
  if (next.length === accounts.length) return false
  await writeAccountsRaw(next)
  return true
}

export async function recordTestResult(id, lastTest) {
  const accounts = await readAccountsRaw()
  const idx = accounts.findIndex((a) => a.id === id)
  if (idx < 0) return null
  accounts[idx] = { ...accounts[idx], lastTest }
  await writeAccountsRaw(accounts)
  return sanitizeAccount(accounts[idx])
}
