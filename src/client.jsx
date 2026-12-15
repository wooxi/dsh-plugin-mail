import { useCallback, useEffect, useState } from 'react'
import {
  Button,
  Input,
  Modal,
  StateDot,
  Switch,
  Tag,
} from '@deepseek-ai/dsh-client-ui-primitives'

const ROUTE = '/api/dsh/mail'
const SECTION_ID = 'mail'
const STYLE_ID = 'dsh-plugin-mail-styles-v3'

const PRESET_SHORT_LABELS = {
  qq: 'QQ 邮箱',
  gmail: 'Gmail',
  custom: '自定义',
}

const CSS = `
.dsh-mail-root {
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--dsw-alias-label-primary, #1f1e1d);
}
.dsh-mail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.dsh-mail-header-text {
  min-width: 0;
  flex: 1;
}
.dsh-mail-header-action {
  flex-shrink: 0;
  white-space: nowrap;
}
.dsh-mail-header-action button {
  white-space: nowrap;
}
.dsh-mail-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--dsw-alias-label-primary);
}
.dsh-mail-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-mail-empty {
  border: 1px dashed var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.12));
  border-radius: var(--dsw-radius-lg, 12px);
  padding: 28px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: var(--dsw-alias-bg-layer-1, transparent);
}
.dsh-mail-empty-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.dsh-mail-empty-desc {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
  max-width: 420px;
  line-height: 20px;
}
.dsh-mail-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-mail-card {
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.1));
  border-radius: var(--dsw-radius-lg, 12px);
  padding: 14px 16px;
  background: var(--dsw-alias-bg-base, transparent);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  transition: background 120ms ease, border-color 120ms ease;
}
.dsh-mail-card:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.02));
}
.dsh-mail-card-main {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dsh-mail-card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.dsh-mail-alias {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mail-address {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-mail-meta {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 18px;
}
.dsh-mail-meta-err {
  color: var(--dsw-alias-state-error-primary, #c94a4a);
}
.dsh-mail-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.dsh-mail-actions button {
  white-space: nowrap;
}
.dsh-mail-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.dsh-mail-presets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: var(--dsw-radius-md, 10px);
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
}
.dsh-mail-preset-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  padding: 6px 8px;
  text-align: center;
  border-radius: var(--dsw-radius-sm, 7px);
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, color 120ms ease, box-shadow 120ms ease;
}
.dsh-mail-preset-btn:hover {
  color: var(--dsw-alias-label-primary);
  background: rgba(0, 0, 0, 0.03);
}
.dsh-mail-preset-btn[data-active='true'] {
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.1));
  box-shadow: var(--dsw-elevation-soft, 0 1px 2px rgba(0, 0, 0, 0.06));
}
.dsh-mail-hint {
  border-radius: var(--dsw-radius-md, 8px);
  padding: 10px 12px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
}
.dsh-mail-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.dsh-mail-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.dsh-mail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 80px;
  gap: 10px;
}
.dsh-mail-row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.dsh-mail-error-banner {
  border-radius: var(--dsw-radius-md, 8px);
  padding: 10px 12px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary, #c94a4a);
  background: rgba(201, 74, 74, 0.08);
  border: 1px solid rgba(201, 74, 74, 0.25);
}
.dsh-mail-adv-toggle {
  background: none;
  border: 0;
  padding: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  text-align: left;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.dsh-mail-btn-danger {
  background: var(--dsw-alias-state-error-primary, #c94a4a);
  color: var(--dsw-alias-label-primary-foreground, #ffffff);
}
.dsh-mail-btn-danger:hover:not(:disabled) {
  background: var(--dsw-alias-state-error-primary, #c94a4a);
  opacity: 0.9;
}
`

function ensureStyles() {
  if (typeof document === 'undefined') return () => {}
  let style = document.getElementById(STYLE_ID)
  if (!style) {
    style = document.createElement('style')
    style.id = STYLE_ID
    document.head.appendChild(style)
  }
  style.textContent = CSS
  return () => {
    style?.remove()
  }
}

function MailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function PlusIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

async function apiGet() {
  const res = await fetch(ROUTE, { credentials: 'same-origin' })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  return data
}

async function apiPost(payload) {
  const res = await fetch(ROUTE, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  return data
}

function statusMeta(account) {
  if (!account.enabled) return { dot: 'idle', tone: 'outline', label: '已停用' }
  if (!account.lastTest) return { dot: 'idle', tone: 'outline', label: '未测试' }
  if (account.lastTest.ok) return { dot: 'done', tone: 'success', label: '已连通' }
  return { dot: 'warning', tone: 'warning', label: '连接异常' }
}

function detectPresetFromEmail(email) {
  const domain = (email.split('@')[1] || '').toLowerCase().trim()
  if (domain === 'qq.com' || domain === 'foxmail.com') return 'qq'
  if (domain === 'gmail.com' || domain === 'googlemail.com') return 'gmail'
  return null
}

function emptyDraft(presets, existing) {
  if (existing) {
    return {
      id: existing.id,
      preset: existing.preset || 'custom',
      alias: existing.alias || '',
      email: existing.email || '',
      username: existing.username || existing.email || '',
      password: '',
      readOnly: Boolean(existing.readOnly),
      proxyUrl: existing.proxyUrl || '',
      imapHost: existing.imapHost || '',
      imapPort: String(existing.imapPort ?? 993),
      imapSecure: existing.imapSecure !== false,
      smtpHost: existing.smtpHost || '',
      smtpPort: String(existing.smtpPort ?? 465),
      smtpSecure: existing.smtpSecure !== false,
      enabled: existing.enabled !== false,
    }
  }
  const qq = presets.find((p) => p.id === 'qq') || presets[0] || {
    id: 'qq', imapHost: 'imap.qq.com', imapPort: 993, imapSecure: true,
    smtpHost: 'smtp.qq.com', smtpPort: 465, smtpSecure: true,
  }
  return {
    id: null,
    preset: qq.id,
    alias: '',
    email: '',
    username: '',
    password: '',
    readOnly: false,
    proxyUrl: '',
    imapHost: qq.imapHost,
    imapPort: String(qq.imapPort),
    imapSecure: qq.imapSecure,
    smtpHost: qq.smtpHost,
    smtpPort: String(qq.smtpPort),
    smtpSecure: qq.smtpSecure,
    enabled: true,
  }
}

function MailSettingsSection() {
  useEffect(() => {
    ensureStyles()
  }, [])

  const [loading, setLoading] = useState(true)
  const [presets, setPresets] = useState([])
  const [accounts, setAccounts] = useState([])
  const [error, setError] = useState(null)
  const [testingId, setTestingId] = useState(null)

  const [modalOpen, setModalOpen] = useState(false)
  const [draft, setDraft] = useState(null)
  const [manualPreset, setManualPreset] = useState(false)
  const [showAdv, setShowAdv] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState(null)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const refresh = useCallback(async () => {
    try {
      setError(null)
      const data = await apiGet()
      setPresets(data.presets || [])
      setAccounts(data.accounts || [])
    } catch (err) {
      setError(err?.message || '加载邮箱配置失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const openCreate = () => {
    const d = emptyDraft(presets, null)
    setDraft(d)
    setManualPreset(false)
    setShowAdv(d.preset === 'custom')
    setFormError(null)
    setModalOpen(true)
  }

  const openEdit = (acc) => {
    const d = emptyDraft(presets, acc)
    setDraft(d)
    setManualPreset(true)
    setShowAdv(d.preset === 'custom' || Boolean(d.proxyUrl))
    setFormError(null)
    setModalOpen(true)
  }

  const applyPresetToDraft = (baseDraft, presetId) => {
    const p = presets.find((item) => item.id === presetId)
    if (!p) return baseDraft
    return {
      ...baseDraft,
      preset: p.id,
      imapHost: p.imapHost || baseDraft.imapHost,
      imapPort: String(p.imapPort || 993),
      imapSecure: p.imapSecure,
      smtpHost: p.smtpHost || baseDraft.smtpHost,
      smtpPort: String(p.smtpPort || 465),
      smtpSecure: p.smtpSecure,
    }
  }

  const selectPreset = (presetId) => {
    if (!draft) return
    setManualPreset(true)
    setDraft(applyPresetToDraft(draft, presetId))
    if (presetId === 'custom') setShowAdv(true)
  }

  const handleEmailChange = (val) => {
    if (!draft) return
    let next = { ...draft, email: val }
    if (!draft.id && !manualPreset) {
      const detected = detectPresetFromEmail(val)
      if (detected && detected !== draft.preset) {
        next = applyPresetToDraft(next, detected)
      }
    }
    setDraft(next)
  }

  const handleSave = async () => {
    if (!draft) return
    setSaving(true)
    setFormError(null)
    try {
      await apiPost({
        action: 'save',
        account: {
          ...draft,
          imapPort: Number(draft.imapPort || 993),
          smtpPort: Number(draft.smtpPort || 465),
          username: draft.username || draft.email,
        },
      })
      setModalOpen(false)
      await refresh()
    } catch (err) {
      setFormError(err?.message || '保存失败')
    } finally {
      setSaving(false)
    }
  }

  const handleTest = async (acc) => {
    setTestingId(acc.id)
    setError(null)
    try {
      await apiPost({ action: 'test', id: acc.id })
      await refresh()
    } catch (err) {
      setError(err?.message || '连接测试失败')
    } finally {
      setTestingId(null)
    }
  }

  const handleToggle = async (acc, nextEnabled) => {
    setError(null)
    try {
      await apiPost({
        action: 'save',
        account: { id: acc.id, enabled: nextEnabled },
      })
      await refresh()
    } catch (err) {
      setError(err?.message || '切换状态失败')
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await apiPost({ action: 'delete', id: deleteTarget.id })
      setDeleteTarget(null)
      await refresh()
    } catch (err) {
      setError(err?.message || '删除失败')
    } finally {
      setDeleting(false)
    }
  }

  const activePreset = presets.find((p) => p.id === draft?.preset)

  return (
    <div className="dsh-mail-root">
      <div className="dsh-mail-header">
        <div className="dsh-mail-header-text">
          <h3 className="dsh-mail-title">多邮箱管理</h3>
          <p className="dsh-mail-subtitle">
            统一管理 QQ 邮箱、Gmail、163、Outlook 及自建 IMAP/SMTP 账号。发信与永久删除均需您的二次确认。
          </p>
        </div>
        <div className="dsh-mail-header-action">
          <Button variant="primary" size="sm" icon={<PlusIcon />} onClick={openCreate}>
            添加邮箱
          </Button>
        </div>
      </div>

      {error && <div className="dsh-mail-error-banner">{error}</div>}

      {loading ? (
        <div className="dsh-mail-meta">正在读取邮箱配置…</div>
      ) : accounts.length === 0 ? (
        <div className="dsh-mail-empty">
          <MailIcon size={24} />
          <div className="dsh-mail-empty-title">还没有绑定任何邮箱</div>
          <div className="dsh-mail-empty-desc">
            添加你的 QQ 邮箱或 Gmail（使用授权码 / 应用专用密码）后，就可以直接让我帮你查邮件、搜附件、整理收件箱或起草回复。
          </div>
          <Button variant="outline" size="sm" icon={<PlusIcon />} onClick={openCreate}>
            立即添加第一个邮箱
          </Button>
        </div>
      ) : (
        <div className="dsh-mail-list">
          {accounts.map((acc) => {
            const st = statusMeta(acc)
            const presetLabel = PRESET_SHORT_LABELS[acc.preset] || acc.preset
            const testing = testingId === acc.id
            return (
              <div key={acc.id} className="dsh-mail-card">
                <div className="dsh-mail-card-main">
                  <div className="dsh-mail-card-top">
                    <StateDot state={testing ? 'ongoing' : st.dot} />
                    <span className="dsh-mail-alias">{acc.alias}</span>
                    <Tag tone="outline">{presetLabel}</Tag>
                    {acc.readOnly && <Tag tone="outline">只读</Tag>}
                    <Tag tone={st.tone}>{testing ? '测试中…' : st.label}</Tag>
                  </div>
                  <div className="dsh-mail-address">{acc.email}</div>
                  {acc.lastTest && (
                    <div className={acc.lastTest.ok ? 'dsh-mail-meta' : 'dsh-mail-meta dsh-mail-meta-err'}>
                      {acc.lastTest.ok
                        ? `收件箱共 ${acc.lastTest.imap?.total ?? 0} 封 · ${acc.lastTest.imap?.unseen ?? 0} 封未读 · SMTP 正常`
                        : `IMAP: ${acc.lastTest.imap?.ok ? '正常' : acc.lastTest.imap?.error || '失败'} | SMTP: ${acc.lastTest.smtp?.ok ? '正常' : acc.lastTest.smtp?.error || '失败'}`}
                    </div>
                  )}
                </div>

                <div className="dsh-mail-actions">
                  <Switch
                    checked={acc.enabled}
                    onChange={(v) => void handleToggle(acc, v)}
                    label={`启用 ${acc.alias}`}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={testing}
                    onClick={() => void handleTest(acc)}
                  >
                    测试连接
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => openEdit(acc)}>
                    编辑
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(acc)}>
                    删除
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {modalOpen && draft && (
        <Modal
          open={modalOpen}
          title={draft.id ? `编辑邮箱 · ${draft.alias}` : '添加邮箱账号'}
          closeLabel="关闭"
          onClose={() => !saving && setModalOpen(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)} disabled={saving}>
                取消
              </Button>
              <Button variant="primary" onClick={() => void handleSave()} disabled={saving}>
                {saving ? '保存中…' : '保存'}
              </Button>
            </>
          }
        >
          <div className="dsh-mail-form">
            {formError && <div className="dsh-mail-error-banner">{formError}</div>}

            <div className="dsh-mail-field">
              <span className="dsh-mail-label">邮箱类型</span>
              <div className="dsh-mail-presets" role="radiogroup" aria-label="邮箱类型">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="dsh-mail-preset-btn"
                    data-active={draft.preset === p.id ? 'true' : 'false'}
                    onClick={() => selectPreset(p.id)}
                  >
                    {PRESET_SHORT_LABELS[p.id] || p.label}
                  </button>
                ))}
              </div>
            </div>

            {activePreset?.hint && <div className="dsh-mail-hint">{activePreset.hint}</div>}

            <div className="dsh-mail-field">
              <label className="dsh-mail-label">账号别名（方便对话中称呼，如「QQ主号」「工作Gmail」）</label>
              <Input
                value={draft.alias}
                onChange={(e) => setDraft({ ...draft, alias: e.target.value })}
                placeholder="例如：QQ邮箱"
              />
            </div>

            <div className="dsh-mail-field">
              <label className="dsh-mail-label">邮箱地址（输入常见域名会自动匹配预设）</label>
              <Input
                value={draft.email}
                onChange={(e) => handleEmailChange(e.target.value)}
                placeholder="name@example.com"
              />
            </div>

            <div className="dsh-mail-field">
              <label className="dsh-mail-label">
                {draft.id ? '授权码 / 应用专用密码（留空则保持原密码不变）' : '授权码 / 应用专用密码'}
              </label>
              <Input
                type="password"
                value={draft.password}
                onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                placeholder={draft.id ? '已保存，留空不修改' : '填入 IMAP/SMTP 授权码或应用专用密码'}
              />
            </div>

            <div className="dsh-mail-row-between">
              <span className="dsh-mail-label">只读保护（禁止发信与删信，仅允许存草稿/标已读）</span>
              <Switch
                checked={draft.readOnly}
                onChange={(v) => setDraft({ ...draft, readOnly: v })}
                label="只读保护"
              />
            </div>

            <button
              type="button"
              className="dsh-mail-adv-toggle"
              onClick={() => setShowAdv((v) => !v)}
            >
              {showAdv ? '收起服务器高级参数 ▲' : '展开服务器高级参数（IMAP / SMTP / 代理） ▼'}
            </button>

            {showAdv && (
              <>
                <div className="dsh-mail-grid">
                  <div className="dsh-mail-field">
                    <label className="dsh-mail-label">IMAP 服务器</label>
                    <Input
                      value={draft.imapHost}
                      onChange={(e) => setDraft({ ...draft, imapHost: e.target.value })}
                      placeholder="imap.example.com"
                    />
                  </div>
                  <div className="dsh-mail-field">
                    <label className="dsh-mail-label">端口</label>
                    <Input
                      value={draft.imapPort}
                      onChange={(e) => setDraft({ ...draft, imapPort: e.target.value })}
                      placeholder="993"
                    />
                  </div>
                </div>
                <div className="dsh-mail-row-between">
                  <span className="dsh-mail-label">IMAP 使用 SSL/TLS 加密</span>
                  <Switch
                    checked={draft.imapSecure}
                    onChange={(v) => setDraft({ ...draft, imapSecure: v })}
                    label="IMAP 使用 SSL/TLS 加密"
                  />
                </div>

                <div className="dsh-mail-grid">
                  <div className="dsh-mail-field">
                    <label className="dsh-mail-label">SMTP 服务器</label>
                    <Input
                      value={draft.smtpHost}
                      onChange={(e) => setDraft({ ...draft, smtpHost: e.target.value })}
                      placeholder="smtp.example.com"
                    />
                  </div>
                  <div className="dsh-mail-field">
                    <label className="dsh-mail-label">端口</label>
                    <Input
                      value={draft.smtpPort}
                      onChange={(e) => setDraft({ ...draft, smtpPort: e.target.value })}
                      placeholder="465"
                    />
                  </div>
                </div>
                <div className="dsh-mail-row-between">
                  <span className="dsh-mail-label">SMTP 使用 SSL/TLS（465 开，587 STARTTLS 关）</span>
                  <Switch
                    checked={draft.smtpSecure}
                    onChange={(v) => setDraft({ ...draft, smtpSecure: v })}
                    label="SMTP 使用 SSL/TLS"
                  />
                </div>

                <div className="dsh-mail-field">
                  <label className="dsh-mail-label">IMAP 代理地址（可选，如 socks5://127.0.0.1:7890）</label>
                  <Input
                    value={draft.proxyUrl}
                    onChange={(e) => setDraft({ ...draft, proxyUrl: e.target.value })}
                    placeholder="留空则直连 / 走系统透明代理"
                  />
                </div>
              </>
            )}
          </div>
        </Modal>
      )}

      {deleteTarget && (
        <Modal
          open={Boolean(deleteTarget)}
          tone="warning"
          title={`删除邮箱「${deleteTarget.alias}」？`}
          closeLabel="关闭"
          onClose={() => !deleting && setDeleteTarget(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                取消
              </Button>
              <Button variant="primary" className="dsh-mail-btn-danger" onClick={() => void handleDelete()} disabled={deleting}>
                {deleting ? '删除中…' : '确认删除'}
              </Button>
            </>
          }
        >
          <p className="dsh-mail-subtitle">
            将从本地配置中移除 <strong>{deleteTarget.email}</strong> 及其保存的授权码，不会影响邮箱服务器上的任何邮件。
          </p>
        </Modal>
      )}
    </div>
  )
}

export const name = 'mail-client'
export const inject = ['slots']

export function apply(ctx) {
  ctx.effect(() => ensureStyles(), 'mail-client: styles')

  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      {
        name: 'settings.section',
        id: SECTION_ID,
        order: 25,
        label: () => '邮箱',
      },
      MailSettingsSection,
    ),
  )

  ctx.slots.inject('settings.section.icon', () =>
    ctx.slots.register(
      {
        name: 'settings.section.icon',
        id: SECTION_ID,
      },
      ({ size = 16 }) => <MailIcon size={size} />,
    ),
  )
}
