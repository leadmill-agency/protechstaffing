// In-house form delivery. Sends a website form to a private Zapier address.
// Zapier then adds a row to the "Pro-Tech website forms" Google Sheet and
// emails Pro-Tech. No third-party form service sits in between.
//
// It is OFF until FORM_WEBHOOK_URL is set in Vercel. While it is off, or if
// Zapier does not accept a submission, the calling form falls back to
// Formspree, so a submission is never lost by switching this on.
//
// The Zapier address is private: keep it only in Vercel, never in the code.
// A message that starts with [TEST] is logged as a test and emailed to
// Leadmill only, not to Pro-Tech.

export async function sendFormToZapier({ tag, form, fields }) {
  const url = process.env.FORM_WEBHOOK_URL
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        form,
        submittedAt: new Date().toISOString(),
        name: '',
        company: '',
        phone: '',
        email: '',
        inquiryType: '',
        message: '',
        ...fields,
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (res.ok) return true
    console.error(`[${tag}] Zapier did not accept the form (${res.status}), falling back`)
    return false
  } catch (err) {
    console.error(`[${tag}] Zapier send failed, falling back:`, err)
    return false
  }
}
