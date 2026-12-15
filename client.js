window.__ModuleLoader__.load({
	id: "dsh-plugin-mail",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(client_exports);
var import_react = require("react");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime = require("react/jsx-runtime");
var ROUTE = "/api/dsh/mail";
var SECTION_ID = "mail";
var STYLE_ID = "dsh-plugin-mail-styles-v3";
var PRESET_SHORT_LABELS = {
  qq: "QQ \u90AE\u7BB1",
  gmail: "Gmail",
  custom: "\u81EA\u5B9A\u4E49"
};
var CSS = `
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
`;
function ensureStyles() {
  if (typeof document === "undefined") return () => {
  };
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = CSS;
  return () => {
    style?.remove();
  };
}
function MailIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4 7 8 6 8-6" })
  ] });
}
function PlusIcon({ size = 14 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" }) });
}
async function apiGet() {
  const res = await fetch(ROUTE, { credentials: "same-origin" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}
async function apiPost(payload) {
  const res = await fetch(ROUTE, {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}
function statusMeta(account) {
  if (!account.enabled) return { dot: "idle", tone: "outline", label: "\u5DF2\u505C\u7528" };
  if (!account.lastTest) return { dot: "idle", tone: "outline", label: "\u672A\u6D4B\u8BD5" };
  if (account.lastTest.ok) return { dot: "done", tone: "success", label: "\u5DF2\u8FDE\u901A" };
  return { dot: "warning", tone: "warning", label: "\u8FDE\u63A5\u5F02\u5E38" };
}
function detectPresetFromEmail(email) {
  const domain = (email.split("@")[1] || "").toLowerCase().trim();
  if (domain === "qq.com" || domain === "foxmail.com") return "qq";
  if (domain === "gmail.com" || domain === "googlemail.com") return "gmail";
  return null;
}
function emptyDraft(presets, existing) {
  if (existing) {
    return {
      id: existing.id,
      preset: existing.preset || "custom",
      alias: existing.alias || "",
      email: existing.email || "",
      username: existing.username || existing.email || "",
      password: "",
      readOnly: Boolean(existing.readOnly),
      proxyUrl: existing.proxyUrl || "",
      imapHost: existing.imapHost || "",
      imapPort: String(existing.imapPort ?? 993),
      imapSecure: existing.imapSecure !== false,
      smtpHost: existing.smtpHost || "",
      smtpPort: String(existing.smtpPort ?? 465),
      smtpSecure: existing.smtpSecure !== false,
      enabled: existing.enabled !== false
    };
  }
  const qq = presets.find((p) => p.id === "qq") || presets[0] || {
    id: "qq",
    imapHost: "imap.qq.com",
    imapPort: 993,
    imapSecure: true,
    smtpHost: "smtp.qq.com",
    smtpPort: 465,
    smtpSecure: true
  };
  return {
    id: null,
    preset: qq.id,
    alias: "",
    email: "",
    username: "",
    password: "",
    readOnly: false,
    proxyUrl: "",
    imapHost: qq.imapHost,
    imapPort: String(qq.imapPort),
    imapSecure: qq.imapSecure,
    smtpHost: qq.smtpHost,
    smtpPort: String(qq.smtpPort),
    smtpSecure: qq.smtpSecure,
    enabled: true
  };
}
function MailSettingsSection() {
  (0, import_react.useEffect)(() => {
    ensureStyles();
  }, []);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [presets, setPresets] = (0, import_react.useState)([]);
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const [error, setError] = (0, import_react.useState)(null);
  const [testingId, setTestingId] = (0, import_react.useState)(null);
  const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
  const [draft, setDraft] = (0, import_react.useState)(null);
  const [manualPreset, setManualPreset] = (0, import_react.useState)(false);
  const [showAdv, setShowAdv] = (0, import_react.useState)(false);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [formError, setFormError] = (0, import_react.useState)(null);
  const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
  const [deleting, setDeleting] = (0, import_react.useState)(false);
  const refresh = (0, import_react.useCallback)(async () => {
    try {
      setError(null);
      const data = await apiGet();
      setPresets(data.presets || []);
      setAccounts(data.accounts || []);
    } catch (err) {
      setError(err?.message || "\u52A0\u8F7D\u90AE\u7BB1\u914D\u7F6E\u5931\u8D25");
    } finally {
      setLoading(false);
    }
  }, []);
  (0, import_react.useEffect)(() => {
    void refresh();
  }, [refresh]);
  const openCreate = () => {
    const d = emptyDraft(presets, null);
    setDraft(d);
    setManualPreset(false);
    setShowAdv(d.preset === "custom");
    setFormError(null);
    setModalOpen(true);
  };
  const openEdit = (acc) => {
    const d = emptyDraft(presets, acc);
    setDraft(d);
    setManualPreset(true);
    setShowAdv(d.preset === "custom" || Boolean(d.proxyUrl));
    setFormError(null);
    setModalOpen(true);
  };
  const applyPresetToDraft = (baseDraft, presetId) => {
    const p = presets.find((item) => item.id === presetId);
    if (!p) return baseDraft;
    return {
      ...baseDraft,
      preset: p.id,
      imapHost: p.imapHost || baseDraft.imapHost,
      imapPort: String(p.imapPort || 993),
      imapSecure: p.imapSecure,
      smtpHost: p.smtpHost || baseDraft.smtpHost,
      smtpPort: String(p.smtpPort || 465),
      smtpSecure: p.smtpSecure
    };
  };
  const selectPreset = (presetId) => {
    if (!draft) return;
    setManualPreset(true);
    setDraft(applyPresetToDraft(draft, presetId));
    if (presetId === "custom") setShowAdv(true);
  };
  const handleEmailChange = (val) => {
    if (!draft) return;
    let next = { ...draft, email: val };
    if (!draft.id && !manualPreset) {
      const detected = detectPresetFromEmail(val);
      if (detected && detected !== draft.preset) {
        next = applyPresetToDraft(next, detected);
      }
    }
    setDraft(next);
  };
  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setFormError(null);
    try {
      await apiPost({
        action: "save",
        account: {
          ...draft,
          imapPort: Number(draft.imapPort || 993),
          smtpPort: Number(draft.smtpPort || 465),
          username: draft.username || draft.email
        }
      });
      setModalOpen(false);
      await refresh();
    } catch (err) {
      setFormError(err?.message || "\u4FDD\u5B58\u5931\u8D25");
    } finally {
      setSaving(false);
    }
  };
  const handleTest = async (acc) => {
    setTestingId(acc.id);
    setError(null);
    try {
      await apiPost({ action: "test", id: acc.id });
      await refresh();
    } catch (err) {
      setError(err?.message || "\u8FDE\u63A5\u6D4B\u8BD5\u5931\u8D25");
    } finally {
      setTestingId(null);
    }
  };
  const handleToggle = async (acc, nextEnabled) => {
    setError(null);
    try {
      await apiPost({
        action: "save",
        account: { id: acc.id, enabled: nextEnabled }
      });
      await refresh();
    } catch (err) {
      setError(err?.message || "\u5207\u6362\u72B6\u6001\u5931\u8D25");
    }
  };
  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiPost({ action: "delete", id: deleteTarget.id });
      setDeleteTarget(null);
      await refresh();
    } catch (err) {
      setError(err?.message || "\u5220\u9664\u5931\u8D25");
    } finally {
      setDeleting(false);
    }
  };
  const activePreset = presets.find((p) => p.id === draft?.preset);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-header-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "dsh-mail-title", children: "\u591A\u90AE\u7BB1\u7BA1\u7406" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-mail-subtitle", children: "\u7EDF\u4E00\u7BA1\u7406 QQ \u90AE\u7BB1\u3001Gmail\u3001163\u3001Outlook \u53CA\u81EA\u5EFA IMAP/SMTP \u8D26\u53F7\u3002\u53D1\u4FE1\u4E0E\u6C38\u4E45\u5220\u9664\u5747\u9700\u60A8\u7684\u4E8C\u6B21\u786E\u8BA4\u3002" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-header-action", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", size: "sm", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlusIcon, {}), onClick: openCreate, children: "\u6DFB\u52A0\u90AE\u7BB1" }) })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-error-banner", children: error }),
    loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-meta", children: "\u6B63\u5728\u8BFB\u53D6\u90AE\u7BB1\u914D\u7F6E\u2026" }) : accounts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailIcon, { size: 24 }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-empty-title", children: "\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4EFB\u4F55\u90AE\u7BB1" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-empty-desc", children: "\u6DFB\u52A0\u4F60\u7684 QQ \u90AE\u7BB1\u6216 Gmail\uFF08\u4F7F\u7528\u6388\u6743\u7801 / \u5E94\u7528\u4E13\u7528\u5BC6\u7801\uFF09\u540E\uFF0C\u5C31\u53EF\u4EE5\u76F4\u63A5\u8BA9\u6211\u5E2E\u4F60\u67E5\u90AE\u4EF6\u3001\u641C\u9644\u4EF6\u3001\u6574\u7406\u6536\u4EF6\u7BB1\u6216\u8D77\u8349\u56DE\u590D\u3002" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", size: "sm", icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlusIcon, {}), onClick: openCreate, children: "\u7ACB\u5373\u6DFB\u52A0\u7B2C\u4E00\u4E2A\u90AE\u7BB1" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-list", children: accounts.map((acc) => {
      const st = statusMeta(acc);
      const presetLabel = PRESET_SHORT_LABELS[acc.preset] || acc.preset;
      const testing = testingId === acc.id;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-card-main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-card-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.StateDot, { state: testing ? "ongoing" : st.dot }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-mail-alias", children: acc.alias }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tag, { tone: "outline", children: presetLabel }),
            acc.readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tag, { tone: "outline", children: "\u53EA\u8BFB" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tag, { tone: st.tone, children: testing ? "\u6D4B\u8BD5\u4E2D\u2026" : st.label })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-address", children: acc.email }),
          acc.lastTest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: acc.lastTest.ok ? "dsh-mail-meta" : "dsh-mail-meta dsh-mail-meta-err", children: acc.lastTest.ok ? `\u6536\u4EF6\u7BB1\u5171 ${acc.lastTest.imap?.total ?? 0} \u5C01 \xB7 ${acc.lastTest.imap?.unseen ?? 0} \u5C01\u672A\u8BFB \xB7 SMTP \u6B63\u5E38` : `IMAP: ${acc.lastTest.imap?.ok ? "\u6B63\u5E38" : acc.lastTest.imap?.error || "\u5931\u8D25"} | SMTP: ${acc.lastTest.smtp?.ok ? "\u6B63\u5E38" : acc.lastTest.smtp?.error || "\u5931\u8D25"}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            import_dsh_client_ui_primitives.Switch,
            {
              checked: acc.enabled,
              onChange: (v) => void handleToggle(acc, v),
              label: `\u542F\u7528 ${acc.alias}`
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            import_dsh_client_ui_primitives.Button,
            {
              variant: "outline",
              size: "sm",
              disabled: testing,
              onClick: () => void handleTest(acc),
              children: "\u6D4B\u8BD5\u8FDE\u63A5"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "ghost", size: "sm", onClick: () => openEdit(acc), children: "\u7F16\u8F91" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "ghost", size: "sm", onClick: () => setDeleteTarget(acc), children: "\u5220\u9664" })
        ] })
      ] }, acc.id);
    }) }),
    modalOpen && draft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_dsh_client_ui_primitives.Modal,
      {
        open: modalOpen,
        title: draft.id ? `\u7F16\u8F91\u90AE\u7BB1 \xB7 ${draft.alias}` : "\u6DFB\u52A0\u90AE\u7BB1\u8D26\u53F7",
        closeLabel: "\u5173\u95ED",
        onClose: () => !saving && setModalOpen(false),
        footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "ghost", onClick: () => setModalOpen(false), disabled: saving, children: "\u53D6\u6D88" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", onClick: () => void handleSave(), disabled: saving, children: saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58" })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-form", children: [
          formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-error-banner", children: formError }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-mail-label", children: "\u90AE\u7BB1\u7C7B\u578B" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-presets", role: "radiogroup", "aria-label": "\u90AE\u7BB1\u7C7B\u578B", children: presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-mail-preset-btn",
                "data-active": draft.preset === p.id ? "true" : "false",
                onClick: () => selectPreset(p.id),
                children: PRESET_SHORT_LABELS[p.id] || p.label
              },
              p.id
            )) })
          ] }),
          activePreset?.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-mail-hint", children: activePreset.hint }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "\u8D26\u53F7\u522B\u540D\uFF08\u65B9\u4FBF\u5BF9\u8BDD\u4E2D\u79F0\u547C\uFF0C\u5982\u300CQQ\u4E3B\u53F7\u300D\u300C\u5DE5\u4F5CGmail\u300D\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_dsh_client_ui_primitives.Input,
              {
                value: draft.alias,
                onChange: (e) => setDraft({ ...draft, alias: e.target.value }),
                placeholder: "\u4F8B\u5982\uFF1AQQ\u90AE\u7BB1"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "\u90AE\u7BB1\u5730\u5740\uFF08\u8F93\u5165\u5E38\u89C1\u57DF\u540D\u4F1A\u81EA\u52A8\u5339\u914D\u9884\u8BBE\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_dsh_client_ui_primitives.Input,
              {
                value: draft.email,
                onChange: (e) => handleEmailChange(e.target.value),
                placeholder: "name@example.com"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: draft.id ? "\u6388\u6743\u7801 / \u5E94\u7528\u4E13\u7528\u5BC6\u7801\uFF08\u7559\u7A7A\u5219\u4FDD\u6301\u539F\u5BC6\u7801\u4E0D\u53D8\uFF09" : "\u6388\u6743\u7801 / \u5E94\u7528\u4E13\u7528\u5BC6\u7801" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_dsh_client_ui_primitives.Input,
              {
                type: "password",
                value: draft.password,
                onChange: (e) => setDraft({ ...draft, password: e.target.value }),
                placeholder: draft.id ? "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4E0D\u4FEE\u6539" : "\u586B\u5165 IMAP/SMTP \u6388\u6743\u7801\u6216\u5E94\u7528\u4E13\u7528\u5BC6\u7801"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-row-between", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-mail-label", children: "\u53EA\u8BFB\u4FDD\u62A4\uFF08\u7981\u6B62\u53D1\u4FE1\u4E0E\u5220\u4FE1\uFF0C\u4EC5\u5141\u8BB8\u5B58\u8349\u7A3F/\u6807\u5DF2\u8BFB\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              import_dsh_client_ui_primitives.Switch,
              {
                checked: draft.readOnly,
                onChange: (v) => setDraft({ ...draft, readOnly: v }),
                label: "\u53EA\u8BFB\u4FDD\u62A4"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-mail-adv-toggle",
              onClick: () => setShowAdv((v) => !v),
              children: showAdv ? "\u6536\u8D77\u670D\u52A1\u5668\u9AD8\u7EA7\u53C2\u6570 \u25B2" : "\u5C55\u5F00\u670D\u52A1\u5668\u9AD8\u7EA7\u53C2\u6570\uFF08IMAP / SMTP / \u4EE3\u7406\uFF09 \u25BC"
            }
          ),
          showAdv && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-grid", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "IMAP \u670D\u52A1\u5668" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_dsh_client_ui_primitives.Input,
                  {
                    value: draft.imapHost,
                    onChange: (e) => setDraft({ ...draft, imapHost: e.target.value }),
                    placeholder: "imap.example.com"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "\u7AEF\u53E3" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_dsh_client_ui_primitives.Input,
                  {
                    value: draft.imapPort,
                    onChange: (e) => setDraft({ ...draft, imapPort: e.target.value }),
                    placeholder: "993"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-row-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-mail-label", children: "IMAP \u4F7F\u7528 SSL/TLS \u52A0\u5BC6" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_dsh_client_ui_primitives.Switch,
                {
                  checked: draft.imapSecure,
                  onChange: (v) => setDraft({ ...draft, imapSecure: v }),
                  label: "IMAP \u4F7F\u7528 SSL/TLS \u52A0\u5BC6"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-grid", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "SMTP \u670D\u52A1\u5668" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_dsh_client_ui_primitives.Input,
                  {
                    value: draft.smtpHost,
                    onChange: (e) => setDraft({ ...draft, smtpHost: e.target.value }),
                    placeholder: "smtp.example.com"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "\u7AEF\u53E3" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  import_dsh_client_ui_primitives.Input,
                  {
                    value: draft.smtpPort,
                    onChange: (e) => setDraft({ ...draft, smtpPort: e.target.value }),
                    placeholder: "465"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-row-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-mail-label", children: "SMTP \u4F7F\u7528 SSL/TLS\uFF08465 \u5F00\uFF0C587 STARTTLS \u5173\uFF09" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_dsh_client_ui_primitives.Switch,
                {
                  checked: draft.smtpSecure,
                  onChange: (v) => setDraft({ ...draft, smtpSecure: v }),
                  label: "SMTP \u4F7F\u7528 SSL/TLS"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-mail-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "dsh-mail-label", children: "IMAP \u4EE3\u7406\u5730\u5740\uFF08\u53EF\u9009\uFF0C\u5982 socks5://127.0.0.1:7890\uFF09" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                import_dsh_client_ui_primitives.Input,
                {
                  value: draft.proxyUrl,
                  onChange: (e) => setDraft({ ...draft, proxyUrl: e.target.value }),
                  placeholder: "\u7559\u7A7A\u5219\u76F4\u8FDE / \u8D70\u7CFB\u7EDF\u900F\u660E\u4EE3\u7406"
                }
              )
            ] })
          ] })
        ] })
      }
    ),
    deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_dsh_client_ui_primitives.Modal,
      {
        open: Boolean(deleteTarget),
        tone: "warning",
        title: `\u5220\u9664\u90AE\u7BB1\u300C${deleteTarget.alias}\u300D\uFF1F`,
        closeLabel: "\u5173\u95ED",
        onClose: () => !deleting && setDeleteTarget(null),
        footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "ghost", onClick: () => setDeleteTarget(null), disabled: deleting, children: "\u53D6\u6D88" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "primary", className: "dsh-mail-btn-danger", onClick: () => void handleDelete(), disabled: deleting, children: deleting ? "\u5220\u9664\u4E2D\u2026" : "\u786E\u8BA4\u5220\u9664" })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "dsh-mail-subtitle", children: [
          "\u5C06\u4ECE\u672C\u5730\u914D\u7F6E\u4E2D\u79FB\u9664 ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: deleteTarget.email }),
          " \u53CA\u5176\u4FDD\u5B58\u7684\u6388\u6743\u7801\uFF0C\u4E0D\u4F1A\u5F71\u54CD\u90AE\u7BB1\u670D\u52A1\u5668\u4E0A\u7684\u4EFB\u4F55\u90AE\u4EF6\u3002"
        ] })
      }
    )
  ] });
}
var name = "mail-client";
var inject = ["slots"];
function apply(ctx) {
  ctx.effect(() => ensureStyles(), "mail-client: styles");
  ctx.slots.inject(
    "settings.section",
    () => ctx.slots.register(
      {
        name: "settings.section",
        id: SECTION_ID,
        order: 25,
        label: () => "\u90AE\u7BB1"
      },
      MailSettingsSection
    )
  );
  ctx.slots.inject(
    "settings.section.icon",
    () => ctx.slots.register(
      {
        name: "settings.section.icon",
        id: SECTION_ID
      },
      ({ size = 16 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailIcon, { size })
    )
  );
}
		return module.exports;
	}
});
