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
  address: '803, Lodha A Tower 4, Majiwada, Mumbai, Maharashtra 400601',
  locationShort: 'Mumbai, Maharashtra, India',
  hours: 'Monday to Saturday, 10am to 7pm (IST)',
  schoolDashUrl: 'https://schooldash.in',
  /**
   * Optional form backend (e.g. a Formspree / Web3Forms / your own API URL that
   * accepts a JSON POST). When empty, the form opens WhatsApp with the details
   * pre-filled so no inquiry is ever lost.
   */
  formEndpoint: '',
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/** "Reliability and standards" strip on the homepage (four items). */
export const metrics: { value: string; label: string }[] = [
  { value: '100%', label: 'Code & IP ownership' },
  { value: '2', label: 'Live platforms built & run' },
  { value: 'In-house', label: 'Engineering' },
  { value: '<24h', label: 'Response time' },
]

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
