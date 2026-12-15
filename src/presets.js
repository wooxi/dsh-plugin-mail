export const MAIL_PRESETS = {
  qq: {
    id: 'qq',
    label: 'QQ 邮箱',
    imapHost: 'imap.qq.com',
    imapPort: 993,
    imapSecure: true,
    smtpHost: 'smtp.qq.com',
    smtpPort: 465,
    smtpSecure: true,
    hint: '请到 QQ 邮箱「设置 → 账号 → POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV 服务」开启 IMAP 并生成授权码。',
  },
  gmail: {
    id: 'gmail',
    label: 'Gmail',
    imapHost: 'imap.gmail.com',
    imapPort: 993,
    imapSecure: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: 465,
    smtpSecure: true,
    hint: '请开启 Google 账号两步验证，并在「安全性 → 应用专用密码」生成 16 位密码填入。',
  },
  custom: {
    id: 'custom',
    label: '自定义',
    imapHost: '',
    imapPort: 993,
    imapSecure: true,
    smtpHost: '',
    smtpPort: 465,
    smtpSecure: true,
    hint: '适用于 163、Outlook、企业邮箱、自建 Postfix/Dovecot 等任意标准 IMAP/SMTP 邮箱。',
  },
}

export function resolveAccountConfig(account) {
  const preset = MAIL_PRESETS[account.preset] ?? MAIL_PRESETS.custom
  return {
    ...account,
    imapHost: account.imapHost || preset.imapHost,
    imapPort: Number(account.imapPort || preset.imapPort || 993),
    imapSecure: account.imapSecure ?? preset.imapSecure,
    smtpHost: account.smtpHost || preset.smtpHost,
    smtpPort: Number(account.smtpPort || preset.smtpPort || 465),
    smtpSecure: account.smtpSecure ?? preset.smtpSecure,
  }
}
