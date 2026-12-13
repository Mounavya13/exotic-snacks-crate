export const media = '/rebuild-media'
export const email = 'contact@exoticsnackscrate.com'
export const emailUrl = (subject?: string) => `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const policies = [
  { path: '/privacy-policy', label: 'Privacy policy' },
  { path: '/shipping-policy', label: 'Shipping policy' },
  { path: '/refund-policy', label: 'Refund policy' },
  { path: '/terms-of-service', label: 'Terms of service' },
]

export const story = [
  {
    title: 'Our mission',
    text: 'Exotic Snacks Crate brings hard-to-find treats to snack lovers across the United States. From limited-edition chips and international sodas to mystery boxes packed with surprises, we hunt down flavors you will not find at ordinary grocery stores.',
  },
  {
    title: 'What we offer',
    text: 'Shop by collection—chips, drinks, cookies, chocolate, and more—or grab a mystery box for a curated adventure. New products are added regularly as we discover fresh imports and seasonal drops.',
  },
  {
    title: 'Quality & sourcing',
    text: 'We work with trusted suppliers and inspect inventory on arrival. Product descriptions include origin and weight details whenever available so you know exactly what you are ordering.',
  },
  {
    title: 'Stay connected',
    text: 'Follow our journey as we expand collections and store locations.',
  },
]

export const copyright = '© 2026 Exotic Snacks Crate. All rights reserved.'

