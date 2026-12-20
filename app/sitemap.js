import { getAllPosts } from '@/lib/blog'

const BASE = 'https://www.protechstaffing.com'

export default function sitemap() {
  const now = new Date().toISOString()

  const staticPages = [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/employers`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/how-we-screen`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/job-seekers`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/industries`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/data-center-staffing`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/data-center-staffing/low-voltage-fiber`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/data-center-staffing/equipment-manufacturing`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/locations`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/request-1095c`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/leave-a-review`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/sms-terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/editorial-policy`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const blogPosts = getAllPosts().map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
    lastModified: post.updated || post.date || now,
  }))

  const industries = [
    'electronics-manufacturing',
    'light-industrial',
    'warehouse-distribution',
    'supply-chain-logistics',
    'administrative-clerical',
    'general-labor',
    'engineering',
    'forklift-operator-staffing-dfw',
    'warehouse-staffing-dfw',
  ].map(slug => ({
    url: `${BASE}/industries/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const locations = [
    'richardson-tx',
    'bedford-tx',
    'austin-tx',
    'tampa-fl',
    'san-jose-ca',
    'phoenix-az',
    'cincinnati-oh',
    'arlington-tx',
    'fort-worth-tx',
    'irving-tx',
    'grand-prairie-tx',
  ].map(slug => ({
    url: `${BASE}/locations/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  return [
    ...staticPages.map((entry) => ({ ...entry, lastModified: now })),
    ...industries.map((entry) => ({ ...entry, lastModified: now })),
    ...locations.map((entry) => ({ ...entry, lastModified: now })),
    // Blog posts already carry their own lastModified
    ...blogPosts,
  ]
}
