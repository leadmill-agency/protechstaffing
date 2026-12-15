import HomePage from './HomeClient'

// Server wrapper so the homepage can declare its canonical URL
// (the page body is a client component and cannot export metadata).
export const metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return <HomePage />
}
