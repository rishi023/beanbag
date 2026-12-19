import { ArrowRight, Clock, Lock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Server, Wallet } from 'lucide-react'
import { metrics, partnerLogos, site, testimonials, whatsappLink } from '../../data/site'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { Eyebrow, Section, SectionHeader } from '../ui/Section'
import { Reveal } from '../ui/Reveal'

/* ----------------------------------------------------------------- Page hero */

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  description: React.ReactNode
  children?: React.ReactNode
  aside?: React.ReactNode
}

/** Hero used by inner pages. Holds the page's single <h1>. */
export function PageHero({ eyebrow, title, description, children, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div
        className={cn(
          'relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:px-8',
          aside && 'lg:grid-cols-[1.1fr_0.9fr] lg:items-center',
        )}
      >
        <div className="animate-fade-up max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-balance font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-400 sm:text-xl">{description}</p>
          {children && <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div>}
        </div>
        {aside && <div className="animate-fade-up [animation-delay:150ms]">{aside}</div>}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- Closing CTA */

export function ClosingCTA({
  title = 'Talk to our team.',
  description = 'Drop your number and email, or reach us straight on WhatsApp.',
}: {
  title?: string
  description?: string
}) {
  return (
    <Section className="pt-8 md:pt-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-panel px-6 py-16 text-center sm:px-12 md:py-24">
          <div className="lime-glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-zinc-400">{description}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink to="/contact" size="lg">
                Start a Project <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink to={whatsappLink()} size="lg" variant="secondary">
                <MessageCircle className="h-4 w-4 text-lime" /> WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

/* ------------------------------------------------------------- Contact info */

export function ContactDetails({ showAddress = true, className }: { showAddress?: boolean; className?: string }) {
  const rows = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'Phone / WhatsApp', value: site.phoneDisplay, href: `tel:${site.phoneE164}` },
    showAddress
      ? { icon: MapPin, label: 'Office', value: site.address }
      : { icon: MapPin, label: 'Location', value: site.locationShort },
    { icon: Clock, label: 'Hours', value: site.hours },
  ]
  return (
    <ul className={cn('divide-y divide-line', className)}>
      {rows.map((r) => (
        <li key={r.label} className="flex gap-4 py-5 first:pt-0 last:pb-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] text-lime">
            <r.icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{r.label}</p>
            {r.href ? (
              <a href={r.href} className="mt-1 block break-words text-[15px] text-white transition-colors hover:text-lime">
                {r.value}
              </a>
            ) : (
              <p className="mt-1 text-[15px] leading-relaxed text-white">{r.value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------------------------ Logo marquee */

/** Real schools & clients. Renders nothing until logos are added in data/site.ts. */
export function LogoStrip() {
  if (partnerLogos.length === 0) return null
  const marquee = partnerLogos.length >= 5
  const items = marquee ? [...partnerLogos, ...partnerLogos] : partnerLogos
  return (
    <section className="border-y border-line py-10" aria-label="Trusted by">
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
        Trusted by schools &amp; growing businesses
      </p>
      <div className={cn('overflow-hidden', marquee && 'mask-fade-x')}>
        <div className={cn('flex items-center gap-14', marquee ? 'w-max animate-marquee hover:[animation-play-state:paused]' : 'flex-wrap justify-center')}>
          {items.map((l, i) => (
            <img
              key={`${l.name}-${i}`}
              src={l.src}
              alt={i < partnerLogos.length ? l.name : ''}
              className="h-9 w-auto opacity-60 brightness-0 invert transition-opacity hover:opacity-100"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Metrics strip */

export function MetricsStrip() {
  const shown = metrics.filter((m) => m.value).slice(0, 4)
  return (
    <Reveal>
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line-strong bg-white/[0.02] backdrop-blur-xl md:grid-cols-4">
        {shown.map((m, i) => (
          <div
            key={m.label}
            className={cn(
              'relative px-6 py-8 text-center md:py-10',
              i % 2 === 1 && 'border-l border-line',
              i >= 2 && 'border-t border-line md:border-t-0',
              i === 2 && 'md:border-l',
            )}
          >
            <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">{m.value}</p>
            <p className="mt-2 text-sm text-zinc-400">{m.label}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

/* --------------------------------------------------------------- Tech badges */

const techBadges = [
  { icon: Server, title: 'AWS / Google Cloud', desc: 'Hosted on trusted cloud infrastructure' },
  { icon: Lock, title: '256-bit SSL', desc: 'Encrypted in transit, end to end' },
  { icon: Wallet, title: 'Razorpay / UPI', desc: 'Integrated payments schools trust' },
  { icon: ShieldCheck, title: 'Daily backups', desc: 'Automated, so data is never lost' },
]

export function TechBadges() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {techBadges.map((b, i) => (
        <Reveal key={b.title} delay={i * 80}>
          <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-panel/60 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-zinc-200">
              <b.icon className="h-[18px] w-[18px]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{b.title}</p>
              <p className="text-xs text-zinc-500">{b.desc}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------- Testimonials */

/** Real quotes only. Renders nothing until testimonials are added in data/site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null
  return (
    <Section>
      <SectionHeader eyebrow="What people say" title="Trusted by the people who use it every day." />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.author} delay={i * 100}>
            <figure className="card-sheen flex h-full flex-col rounded-3xl border border-line p-7">
              <blockquote className="flex-1 text-pretty text-[17px] leading-relaxed text-zinc-200">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                {t.image ? (
                  <img src={t.image} alt="" className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06] text-sm font-semibold text-white">
                    {t.author
                      .split(' ')
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-zinc-500">
                    {t.role}, {t.organization}
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
