import { ArrowRight, ArrowUpRight, Calculator, FileSignature, MapPin, Phone, Wrench } from 'lucide-react'
import { ClosingCTA, PageHero } from '../components/shared/Blocks'
import { ButtonLink } from '../components/ui/Button'
import { IconTile } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow, Section, SectionHeader } from '../components/ui/Section'
import { schoolDashHref } from '../data/products'
import { Link } from '../components/ui/Link'
import { usePageMeta } from '../lib/seo'

/** Add a LinkedIn URL to show the link on a leader's card. */
const leaders = [
  {
    name: 'Vijayashree Shirke',
    role: 'Founder',
    bio: 'Handles business, operations, sales, and finance across BeanBag and our platforms. Keeps the plans realistic and the invoices sensible.',
    linkedin: '',
  },
  {
    name: 'Deo',
    role: 'Chief Technology Officer',
    bio: 'Runs architecture, engineering, security, and releases across our platforms and client builds. Mostly allergic to shortcuts.',
    linkedin: '',
  },
]

const rules = [
  { icon: Calculator, title: 'No mystery math', desc: 'Scope, timelines, and costs are agreed upfront before anyone opens an editor.' },
  { icon: Phone, title: 'Direct lines', desc: 'Leadership stays in the room from the first call through launch.' },
  { icon: FileSignature, title: 'Yours means yours', desc: 'Data access and code ownership are settled cleanly on paper.' },
  { icon: Wrench, title: 'Still here Tuesday', desc: 'We stick around after launch instead of vanishing once the final bill clears.' },
]

export function AboutPage() {
  usePageMeta({
    path: '/about',
    title: 'About BeanBag — Software Company in Thane',
    description:
      'Learn about BeanBag, a Thane-based software company building custom management systems, ERPs, SaaS products, and its own education platforms.',
  })

  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            We make software.{' '}
            <span className="bg-gradient-to-r from-lime to-emerald-300 bg-clip-text text-transparent">Then we actually live with it.</span>
          </>
        }
        description="A Thane software company running our own education platforms alongside custom work for businesses."
      >
        <ButtonLink to="/contact" size="lg">
          Start a Project <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </PageHero>

      {/* Who we are */}
      <Section className="pt-4 md:pt-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-balance font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Less hand-waving, more working software.
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:pt-10">
            <p className="text-pretty text-xl leading-relaxed text-zinc-300">
              BeanBag runs its own live platforms alongside custom builds for companies. Having our own users call us when
              something goes wrong has a funny way of keeping our standards high for everyone else.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <Link to={schoolDashHref} className="group rounded-2xl border border-line bg-panel/60 p-5 transition-colors hover:border-sky-400/30">
                <p className="text-xs uppercase tracking-widest text-zinc-500">Live</p>
                <p className="mt-1 font-display text-xl font-semibold text-white">SchoolDash ↗</p>
              </Link>
              <Link to="/products#collegedash" className="group rounded-2xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet-400/30">
                <p className="text-xs uppercase tracking-widest text-zinc-500">In development</p>
                <p className="mt-1 font-display text-xl font-semibold text-white">CollegeDash</p>
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Leadership */}
      <Section glow>
        <SectionHeader
          eyebrow="Leadership & team"
          title="The people on the hook."
          description="You talk to the people making the calls, not a relay race of account managers."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 120}>
              <article className="card-sheen group relative h-full overflow-hidden rounded-3xl border border-line p-8 md:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/0 blur-3xl transition-colors duration-500 group-hover:bg-lime/10" aria-hidden />
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line-strong bg-gradient-to-br from-white/10 to-white/[0.02] font-display text-xl font-semibold text-white">
                    {l.name
                      .split(' ')
                      .map((p) => p[0])
                      .join('')}
                  </div>
                  {l.linkedin && (
                    <a
                      href={l.linkedin}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${l.name} on LinkedIn`}
                      className="inline-flex items-center gap-1 rounded-full border border-line-strong px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                    >
                      LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-white">{l.name}</h3>
                <p className="mt-1 font-medium text-lime">{l.role}</p>
                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-zinc-400">{l.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-zinc-400">
            <MapPin className="h-4 w-4 text-lime" />
            Backed by developers, QA, and rollout folks working out of Thane.
          </p>
        </Reveal>
      </Section>

      {/* Ground rules */}
      <Section>
        <SectionHeader eyebrow="How we operate" title="Ground rules." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <div className="card-sheen h-full rounded-3xl border border-line p-7">
                <IconTile>
                  <r.icon className="h-5 w-5" />
                </IconTile>
                <h3 className="mt-8 font-display text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-400">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Company details */}
      <Section className="pt-0 md:pt-0">
        <Reveal>
          <div className="grid gap-10 rounded-3xl border border-line bg-panel/50 p-8 md:grid-cols-[0.6fr_1.4fr] md:p-12">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">The basics.</h2>
            <dl className="divide-y divide-line">
              {[
                ['Location', 'Thane West, Maharashtra, India'],
                ['Focus', 'Custom management software, ERPs, SaaS products, and institutional platforms'],
                ['Platforms', 'SchoolDash (Live) • CollegeDash (In Development)'],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-5 first:pt-0 last:pb-0 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="text-sm font-medium uppercase tracking-widest text-zinc-500">{k}</dt>
                  <dd className="text-[17px] text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Section>

      <ClosingCTA />
    </>
  )
}
