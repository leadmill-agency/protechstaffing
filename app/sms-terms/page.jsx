import Link from 'next/link'

const TITLE = 'SMS Terms | Pro-Tech Staffing Services'
const DESCRIPTION =
  'Pro-Tech Staffing Services text messaging terms: what we text about, message frequency, rates, and how to opt out (STOP) or get help (HELP).'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/sms-terms' },
  openGraph: {
    images: [{ url: '/og-image.jpg', width: 1920, height: 1012, alt: 'Pro-Tech Staffing Services' }],
    type: 'website',
    siteName: 'Pro-Tech Staffing Services',
    url: '/sms-terms',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const SECTIONS = [
  {
    heading: 'What we text about',
    body: 'If you agree to receive text messages from Pro-Tech Staffing Services, we text you about recruiting and your work with us. That includes job openings, interviews, onboarding steps and work schedules.',
  },
  {
    heading: 'How you sign up',
    body: 'You sign up by ticking the texting consent box when you apply, or by giving your consent to one of our recruiters. Consent is not a condition of employment. You can apply and work with us without agreeing to text messages.',
  },
  {
    heading: 'Message frequency',
    body: 'Message frequency varies. It depends on the jobs you apply for and where you are in the hiring process.',
  },
  {
    heading: 'Cost',
    body: 'Message and data rates may apply. Your mobile carrier sets those rates. Pro-Tech Staffing Services does not charge you for text messages.',
  },
  {
    heading: 'How to opt out',
    body: 'Reply STOP to any message to stop receiving texts. We send one message to confirm, then no more. You can sign up again at any time.',
  },
  {
    heading: 'How to get help',
    body: 'Reply HELP to any message for help. You can also call us on (972) 234-0505 or use our contact page.',
  },
  {
    heading: 'Carriers',
    body: 'Mobile carriers are not liable for delayed or undelivered messages.',
  },
]

export default function SmsTermsPage() {
  return (
    <>
      <section className="bg-bone pt-20 border-b border-fog">
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <p className="text-xs font-semibold text-ind-green tracking-widest uppercase mb-3">Legal</p>
          <h1 className="font-sans font-semibold text-sig-blue text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
            SMS Terms
          </h1>
        </div>
      </section>

      <section className="bg-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.heading}>
              <h2 className="text-sig-blue font-semibold text-xl mb-3">{s.heading}</h2>
              <p className="text-steel text-base leading-relaxed">{s.body}</p>
            </div>
          ))}
          <div>
            <h2 className="text-sig-blue font-semibold text-xl mb-3">Your privacy</h2>
            <p className="text-steel text-base leading-relaxed">
              Mobile information will not be shared with third parties or affiliates for marketing or promotional
              purposes. Text messaging opt-in data and consent will not be shared with any third parties. Read our{' '}
              <Link
                href="/privacy-policy"
                className="underline underline-offset-2 font-medium text-sig-blue hover:text-ind-green transition-colors"
              >
                privacy policy
              </Link>{' '}
              or{' '}
              <Link
                href="/contact"
                className="underline underline-offset-2 font-medium text-sig-blue hover:text-ind-green transition-colors"
              >
                contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
