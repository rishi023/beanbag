import { ArrowRight, ArrowUpRight, Building, Check, RefreshCcw, ShieldCheck, Sparkles } from 'lucide-react'
import { CollegeDashPeek } from '../components/mockups/CollegeDashPeek'
import { ParentAppPhone, SchoolDashDashboard } from '../components/mockups/SchoolDashMockups'
import { ClosingCTA, PageHero } from '../components/shared/Blocks'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { accentStyles, collegeDash, collegeDashWaitlistHref, type Product, schoolDash } from '../data/products'
import { site } from '../data/site'
import { useInitialHashScroll } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { cn } from '../lib/utils'

const highlights = [
  { icon: Sparkles, label: 'In-house platforms' },
  { icon: Building, label: 'Built for institutions' },
  { icon: RefreshCcw, label: 'Continuously maintained' },
  { icon: ShieldCheck, label: 'Secure & reliable' },
]

export function ProductsPage() {
  usePageMeta({
    path: '/products',
    title: 'Products — SchoolDash & CollegeDash | BeanBag',
    description:
      'SchoolDash and CollegeDash are education platforms built, owned and operated by BeanBag Digi Studio for schools, colleges and higher-education institutions.',
  })
  useInitialHashScroll()

  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Platforms we own and operate."
        description="Long-term software built for institutional administration, maintained by the same team that engineers our client systems."
      >
        <ButtonLink to={site.schoolDashUrl} size="lg">
          Visit SchoolDash <ArrowUpRight className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink to={collegeDashWaitlistHref} size="lg" variant="secondary">
          CollegeDash early access
        </ButtonLink>
      </PageHero>

      {/* Platform highlights */}
      <section aria-label="Platform highlights" className="border-y border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-6 md:grid-cols-4 lg:px-8">
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className={cn(
                'flex items-center gap-3 py-7 md:justify-center',
                i % 2 === 1 && 'pl-5 md:pl-0',
                i > 0 && 'md:border-l md:border-line',
              )}
            >
              <h.icon className="h-5 w-5 shrink-0 text-lime" />
              <span className="text-sm font-medium text-zinc-200">{h.label}</span>
            </div>
          ))}
        </div>
      </section>

      <ProductFeature
        id="schooldash"
        index="01"
        product={schoolDash}
        status={{ label: 'Live', dot: 'bg-lime' }}
        cta={
          <ButtonLink to={site.schoolDashUrl} size="lg" variant="white">
            Explore SchoolDash <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        }
        visual={
          <div className="relative pb-10">
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-sky-500/15 blur-3xl" aria-hidden />
            <div className="relative sm:pr-14">
              <SchoolDashDashboard />
            </div>
            <ParentAppPhone className="absolute -bottom-2 right-0 hidden animate-float sm:block" />
          </div>
        }
      />

      <ProductFeature
        id="collegedash"
        index="02"
        product={collegeDash}
        reverse
        status={{ label: 'In development', dot: 'bg-violet-300' }}
        cta={
          <ButtonLink to={collegeDashWaitlistHref} size="lg">
            Request Early Access <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ButtonLink>
        }
        visual={
          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 rounded-full bg-violet-500/20 blur-3xl" aria-hidden />
            <CollegeDashPeek className="relative h-[320px]" />
          </div>
        }
      />

      <ClosingCTA />
    </>
  )
}

interface ProductFeatureProps {
  id: string
  index: string
  product: Product
  status: { label: string; dot: string }
  cta: React.ReactNode
  visual: React.ReactNode
  reverse?: boolean
}

function ProductFeature({ id, index, product, status, cta, visual, reverse }: ProductFeatureProps) {
  const accent = accentStyles[product.accent]
  return (
    <Section id={id}>
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className={cn(reverse && 'lg:order-2')}>
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-zinc-600">{index}</span>
            <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]', accent.chip)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', status.dot)} />
              {status.label}
            </span>
          </div>
          <h2 className="mt-6 font-display text-5xl font-semibold tracking-[-0.04em] text-white md:text-6xl">{product.name}</h2>
          <p className={cn('mt-2 text-lg font-medium', accent.text)}>{product.subtitle}</p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-zinc-400">{product.longDescription}</p>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Key capabilities</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {product.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-2xl border border-line bg-panel/60 p-4 text-[15px] text-zinc-200">
                <Check className={cn('mt-0.5 h-4 w-4 shrink-0', accent.text)} />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-10">{cta}</div>
        </Reveal>
        <Reveal delay={150} className={cn(reverse && 'lg:order-1')}>
          {visual}
        </Reveal>
      </div>
    </Section>
  )
}
