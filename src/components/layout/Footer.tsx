import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { collegeDashWaitlistHref, schoolDashHref } from '../../data/products'
import { site } from '../../data/site'
import { Link } from '../ui/Link'
import { Logo } from '../ui/Logo'

const columns = [
  {
    title: 'Products',
    links: [
      { label: 'SchoolDash', to: schoolDashHref, external: true },
      { label: 'CollegeDash', to: collegeDashWaitlistHref },
      { label: 'All products', to: '/products' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'Services', to: '/services' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex" aria-label="BeanBag home">
              <Logo />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400">
              {site.legalName} is a product and software studio in Mumbai, building custom software for
              businesses and the education platforms SchoolDash and CollegeDash.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 text-zinc-500" /> {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-zinc-500" /> {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" /> {site.locationShort}
              </li>
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{col.title}</h2>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="group inline-flex items-center gap-1 text-sm text-zinc-300 transition-colors hover:text-white">
                      {l.label}
                      {'external' in l && l.external && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Oversized wordmark */}
        <p
          className="pointer-events-none mt-16 select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] lg:text-[17rem]"
          aria-hidden
        >
          BeanBag
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-sm text-zinc-500 sm:flex-row">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <p>Design. Technology. Systems.</p>
        </div>
      </div>
    </footer>
  )
}
