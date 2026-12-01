import EmployersClient from './EmployersClient'

export const metadata = {
  title: 'Request a Staffing Quote: Industrial Workers | Pro-Tech',
  description: 'Request a temp staffing quote for warehouse, light industrial, and electronics workers. Temporary, temp-to-hire, direct placement, payroll, and PEO.',
  alternates: { canonical: '/employers' },
  openGraph: {
    images: [{ url: '/og-image.jpg', width: 1920, height: 1012, alt: 'Pro-Tech Staffing Services' }],
    type: 'website',
    siteName: 'Pro-Tech Staffing Services',
    url: '/employers',
    title: 'Request a Staffing Quote: Industrial Workers | Pro-Tech',
    description: 'Request industrial, electronics manufacturing, and warehouse workers from Pro-Tech Staffing.',
  },
}

export default function EmployersPage() {
  return <EmployersClient />
}
