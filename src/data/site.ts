/**
 * Single source of truth for company details, contact info, and trust content.
 * Everything here is shown on the live site — only add real, verifiable data.
 */

export const site = {
  name: 'BeanBag',
  legalName: 'BeanBag Digi Studio',
  url: 'https://bean-bag.in',
  email: 'connect@bean-bag.in',
  phoneDisplay: '+91 84338 80289',
  phoneE164: '+918433880289',
  whatsappNumber: '918433880289',
  address: '803, Lodha A Tower 4, Majiwada, Thane West, Maharashtra 400601',
  locationShort: 'Thane West, Maharashtra, India',
  hours: 'Monday to Saturday, business hours (IST)',
  schoolDashUrl: 'https://schooldash.in',
  /** Where SchoolDash demo requests should go. */
  schoolDashDemoUrl: 'https://schooldash.in',
  /**
   * Optional form backend (e.g. a Formspree / Web3Forms / your own API URL that
   * accepts a JSON POST). When empty, the form opens WhatsApp with the details
   * pre-filled so no inquiry is ever lost.
   */
  formEndpoint: '',
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/**
 * "Real Impact" metrics. Set `value` to null to hide a metric until you have a
 * real number (e.g. fill in active schools and students managed on SchoolDash).
 */
export const metrics: { value: string | null; label: string }[] = [
  { value: null, label: 'Schools digitized' },
  { value: null, label: 'Students managed' },
  { value: '99.9%', label: 'Platform uptime' },
  { value: '100%', label: 'In-house engineering' },
  { value: '2', label: 'Platforms we own & run' },
  { value: '<24h', label: 'Inquiry response time' },
]
// The strip shows the first four metrics that have a value.

/**
 * Logos of real schools and clients (monochrome white/grey SVG/PNG in
 * /public/logos). The strip under the hero only renders when this has entries.
 */
export const partnerLogos: { name: string; src: string }[] = []

/**
 * Real quotes only, from SchoolDash schools or studio clients. The section is
 * hidden while this is empty. `image` is an optional crest/headshot path.
 */
export const testimonials: {
  quote: string
  author: string
  role: string
  organization: string
  image?: string
}[] = []

/** "What is this regarding?" pills on the homepage and contact page forms. */
export const homeTopics = [
  { id: 'build', label: 'New Software / Product Build' },
  { id: 'collegedash', label: 'CollegeDash Early Access' },
  { id: 'schooldash', label: 'SchoolDash / Other' },
]

export const contactTopics = [
  { id: 'custom', label: 'Custom Software / ERP' },
  { id: 'saas', label: 'SaaS Product' },
  { id: 'workflow', label: 'Workflow & Portals' },
  { id: 'modernization', label: 'Modernization & Integrations' },
  { id: 'collegedash', label: 'CollegeDash Early Access' },
]
