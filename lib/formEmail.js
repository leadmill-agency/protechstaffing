import { Resend } from 'resend'

// In-house form delivery. Sends a website form straight to Pro-Tech by email
// from our own domain, with no third-party form service in between.
//
// It is OFF until all three settings exist in Vercel:
//   RESEND_API_KEY     - already set
//   RESEND_FROM_EMAIL  - e.g. "Pro-Tech Website <noreply@protechstaffing.com>"
//                        Only works after protechstaffing.com is verified in
//                        Resend (DNS records added by Pro-Tech).
//   FORM_TO_EMAIL      - main recipient(s), comma separated
// Optional:
//   FORM_CC_EMAIL      - cc recipient(s), comma separated
//
// While it is off, or if a send fails, the calling form falls back to
// Formspree, so a submission is never lost by switching this on.

const list = (v) => String(v || '').split(',').map((s) => s.trim()).filter(Boolean)

function escapeHtml(s) {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export function inHouseEmailEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL && list(process.env.FORM_TO_EMAIL).length)
}

// rows: [[label, value], ...]. Empty values are skipped. Returns true if sent.
export async function sendFormEmail({ tag, heading, source, subject, replyTo, rows }) {
  if (!inHouseEmailEnabled()) return false
  try {
    const body = rows
      .filter(([, v]) => v)
      .map(
        ([label, v]) =>
          `<tr><td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top; width: 130px;"><strong>${escapeHtml(label)}</strong></td><td style="padding: 8px 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(v)}</td></tr>`
      )
      .join('')
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #123A67; border-bottom: 2px solid #123A67; padding-bottom: 8px;">${escapeHtml(heading)}</h2>
        <p style="color: #666; font-size: 13px;">Submitted via the Pro-Tech Staffing website (${escapeHtml(source)}).</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">${body}</table>
      </div>`
    const cc = list(process.env.FORM_CC_EMAIL)
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: list(process.env.FORM_TO_EMAIL),
      ...(cc.length ? { cc } : {}),
      replyTo,
      subject,
      html,
    })
    if (error) {
      console.error(`[${tag}] in-house email failed, falling back:`, error)
      return false
    }
    return true
  } catch (err) {
    console.error(`[${tag}] in-house email threw, falling back:`, err)
    return false
  }
}
