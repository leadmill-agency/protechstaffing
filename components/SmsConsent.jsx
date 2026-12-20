import Link from 'next/link'

// Texting consent checkbox for forms that ask for a phone number.
// Carrier rules: unchecked by default, never required, wording as agreed with
// Pro-Tech (Dec 2026). The wording stays in English in every language so it
// matches what was submitted to the carriers.
export default function SmsConsent() {
  return (
    <div className="mb-4">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          name="smsConsent"
          value="yes"
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-fog accent-[#123A67]"
        />
        <span className="text-xs text-steel leading-relaxed">
          I agree to receive recruiting and job-related text messages from Pro-Tech Staffing Services at the number
          provided. Message frequency varies. Msg &amp; data rates may apply. Reply HELP for help, STOP to opt out.
          Consent is not a condition of employment. See our{' '}
          <Link href="/sms-terms" className="underline underline-offset-2 text-sig-blue hover:text-ind-green">
            SMS terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy-policy" className="underline underline-offset-2 text-sig-blue hover:text-ind-green">
            privacy policy
          </Link>
          .
        </span>
      </label>
    </div>
  )
}
