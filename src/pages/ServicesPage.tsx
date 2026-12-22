import { ArrowRight, Check, FileLock2, KeyRound, LifeBuoy, Repeat, Scaling, Target } from 'lucide-react'
import { ErpDiagram, ModernizationDiagram, SaasDiagram, WorkflowDiagram } from '../components/mockups/ServiceDiagrams'
import { ClosingCTA, PageHero } from '../components/shared/Blocks'
import { ButtonLink } from '../components/ui/Button'
import { IconTile } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Section, SectionHeader } from '../components/ui/Section'
import { usePageMeta } from '../lib/seo'
import { cn } from '../lib/utils'

const capabilities = [
  {
    title: 'Custom Management Software & ERPs',
    desc: 'When generic software falls short of how a company runs, we build a custom platform around its core business processes.',
    deliverables: [
      'Custom ERP & operations modules',
      'Department-wise permissions & approval hierarchies',
      'Automated billing, invoicing & ledger tracking',
      'Live management reporting & audit logs',
    ],
    visual: <ErpDiagram />,
  },
  {
    title: 'SaaS Product Development',
    desc: 'We take subscription software from concept to release, bringing practical experience from running our own live platforms to multi-tenant architecture.',
    deliverables: [
      'Multi-company SaaS architecture',
      'Subscription & customer lifecycle management',
      'Admin controls & onboarding workflows',
      'Scalable cloud deployment & monitoring',
    ],
    visual: <SaasDiagram />,
  },
  {
    title: 'Workflow Automation & Operational Portals',
    desc: 'Dedicated portals built around your operating rules, keeping cross-organizational workflows moving inside one system.',
    deliverables: [
      'Vendor, client & partner portals',
      'Automated task routing & approval triggers',
      'AI-assisted document & data processing',
      'Companion iOS & Android apps for field & management teams',
    ],
    visual: <WorkflowDiagram />,
  },
  {
    title: 'Software Modernization & Integrations',
    desc: 'When older platforms start holding a company back, we handle full platform transitions and third-party connectivity under one roof.',
    deliverables: [
      'Outdated software rebuilding & cloud migration',
      'Accounting & third-party software integrations',
      'Database restructuring & speed optimization',
      'Ongoing maintenance & feature expansion',
    ],
    visual: <ModernizationDiagram />,
  },
]

const models = [
  {
    icon: Target,
    name: 'Fixed Project',
    bestFor: 'Building a new software system, SaaS product, portal, or upgrade with a clear list of requirements.',
    how: 'We agree on the work, timeline, and cost before starting, and share regular updates until the software goes live.',
    includes: ['One main point of contact', 'Complete build and launch', 'Full ownership of the code and files'],
  },
  {
    icon: Repeat,
    name: 'Monthly Support & Development',
    bestFor: 'Companies that need regular updates, new features, and upkeep after their software is live.',
    how: 'You pay a set monthly fee, and our team handles ongoing changes, fixes, and day-to-day upkeep.',
    includes: ['Regular updates and new additions', 'Hosting, security, and uptime checks', 'Direct access to the team lead'],
  },
]

const standards = [
  { icon: KeyRound, title: '100% IP Ownership', desc: 'Every line of code, database schema, and design file belongs to you upon handover.' },
  { icon: FileLock2, title: 'Data Privacy First', desc: 'Strict access controls, encrypted databases, and zero unauthorized data sharing.' },
  { icon: Scaling, title: 'Scalable Architecture', desc: 'Clean, documented codebases built so your product grows without needing a rewrite.' },
  { icon: LifeBuoy, title: 'Post-Launch Stability', desc: 'Automated backups, uptime monitoring, and structured release cycles.' },
]

export function ServicesPage() {
  usePageMeta({
    path: '/services',
    title: 'Custom ERP, SaaS & Software Development | BeanBag',
    description:
      'BeanBag builds custom management software, ERPs, SaaS products, operational portals, and system integrations for businesses. Explore our services.',
  })

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Thoughtful systems for complex operations."
        description="From proprietary internal software to full-scale SaaS products, we handle the architecture, development, and ongoing support."
      >
        <ButtonLink to="/contact" size="lg">
          Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </PageHero>

      {/* Core capabilities */}
      <Section className="pt-8 md:pt-12">
        <SectionHeader eyebrow="What we build" title="End-to-end product engineering." />
        <div className="space-y-24 md:space-y-36">
          {capabilities.map((c, i) => (
            <div key={c.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={cn(i % 2 === 1 && 'lg:order-2')}>
                <span className="font-display text-sm font-semibold text-lime">0{i + 1}</span>
                <h3 className="mt-3 text-balance font-display text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
                  {c.title}
                </h3>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-zinc-400">{c.desc}</p>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Deliverables</p>
                <ul className="mt-4 space-y-3">
                  {c.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-[15px] text-zinc-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/10">
                        <Check className="h-3 w-3 text-lime" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className={cn(i % 2 === 1 && 'lg:order-1')}>
                {c.visual}
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      {/* Engagement models */}
      <Section id="engagement" glow>
        <SectionHeader eyebrow="Engagement models" title="Two ways to work with us." align="center" />
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {models.map((m, i) => (
            <Reveal key={m.name} delay={i * 120} className="h-full">
              {/* Highlights on hover, so neither model reads as the default. */}
              <div className="card-sheen group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line p-8 transition-all duration-300 hover:-translate-y-1 hover:border-lime/30 md:p-10">
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-lime/[0.08] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <IconTile className="relative transition-colors duration-300 group-hover:border-lime/30 group-hover:bg-lime/10">
                  <m.icon className="h-5 w-5" />
                </IconTile>
                <h3 className="relative mt-8 font-display text-2xl font-semibold tracking-tight text-white">{m.name}</h3>
                <dl className="relative mt-6 space-y-5 text-[15px] leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Best for</dt>
                    <dd className="mt-1.5 text-zinc-300">{m.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">How it works</dt>
                    <dd className="mt-1.5 text-zinc-300">{m.how}</dd>
                  </div>
                </dl>
                <ul className="relative mt-8 space-y-3 border-t border-line pt-6">
                  {m.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-3 text-[15px] text-white">
                      <Check className="h-4 w-4 shrink-0 text-lime" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Standards */}
      <Section>
        <SectionHeader eyebrow="Standards" title="Built with the same rigor as our own platforms." />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="bg-ink">
              <div className="h-full p-7 md:p-8">
                <IconTile>
                  <s.icon className="h-5 w-5" />
                </IconTile>
                <h3 className="mt-8 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-400">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ClosingCTA title="Talk to our team." description="Tell us what you're building. We'll get back within one business day." />
    </>
  )
}
