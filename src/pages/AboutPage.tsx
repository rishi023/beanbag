import { ArrowRight, ArrowUpRight, Calculator, FileSignature, MapPin, Phone, Wrench } from 'lucide-react'
import { Mascot } from '../components/ui/Mascot'
import { ClosingCTA, PageHero } from '../components/shared/Blocks'
import { ButtonLink } from '../components/ui/Button'
import { IconTile } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow, Section, SectionHeader } from '../components/ui/Section'
import { schoolDashHref } from '../data/products'
import { Link } from '../components/ui/Link'
import { usePageMeta } from '../lib/seo'

/**
 * Leaders are stacked one above the other. `photo` is a path in /public; leave it
 * empty to show a monogram portrait. Add a LinkedIn URL to show the link.
 */
const leaders = [
  {
    name: 'Vijayashree Shirke',
    role: 'Founder',
    bio: 'Handles business, operations, sales, and finance across BeanBag and our platforms. Keeps the plans realistic and the invoices sensible.',
    linkedin: 'https://www.linkedin.com/in/vijayashree-shirke-b155671a9/',
    photo: '/team/vijayashree.webp',
  },
  {
    name: 'Dev',
    role: 'Chief Technology Officer',
    bio: 'Runs architecture, engineering, security, and releases across our platforms and client builds. Mostly allergic to shortcuts.',
    linkedin: '',
    photo: '',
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
    title: 'About BeanBag — Software Company in Mumbai',
    description:
      'Learn about BeanBag, a Mumbai-based software company building custom management systems, ERPs, SaaS products, and its own education platforms.',
  })

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built on clarity, ownership,{' '}
            <span className="bg-gradient-to-r from-lime to-emerald-300 bg-clip-text text-transparent">and good engineering.</span>
          </>
        }
        description="A software company shaped by a simple belief: good software should make complex work feel ordinary."
        aside={<Mascot pose="sitting" className="mx-auto -mt-6 w-56 sm:w-72 lg:mt-0 lg:w-full lg:max-w-sm" />}
      >
        <ButtonLink to="/contact" size="lg">
          Talk to us <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      </PageHero>

      {/* Our story */}
      <Section className="pt-4 md:pt-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-balance font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              How a design studio became a software company.
            </h2>
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-pretty text-lg leading-relaxed text-zinc-400 lg:pt-10">
            <p>
              BeanBag started out as a marketing design studio, spending its first three years working on brand
              identities, campaigns, and visual communication for growing businesses.
            </p>
            <p>
              By the third year, client conversations were consistently moving beyond marketing. Businesses needed
              internal workflows, custom portals, and working software to run their actual operations.
            </p>
            <p>
              Around that time, founder <span className="text-white">Vijayashree</span> met{' '}
              <span className="text-white">Dev</span> during a trip to the mountains. What began as conversations about
              technology and building long-term products turned into a clear working partnership, with Dev joining
              BeanBag as Chief Technology Officer.
            </p>
            <p className="text-xl text-zinc-200">
              With brand clarity, business operations, and core engineering under one roof, BeanBag transitioned fully
              into a software company, building custom business systems alongside its own platforms.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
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
        <div className="mx-auto max-w-5xl space-y-6">
          {leaders.map((l, i) => (
            <Reveal key={l.name} delay={i * 120}>
              <article className="card-sheen group relative grid overflow-hidden rounded-[2rem] border border-line transition-colors duration-300 hover:border-lime/25 sm:min-h-[20rem] sm:grid-cols-[minmax(0,15rem)_1fr] md:grid-cols-[minmax(0,19rem)_1fr]">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/0 blur-3xl transition-colors duration-500 group-hover:bg-lime/10" aria-hidden />
                <div className="relative aspect-[4/5] overflow-hidden border-b border-line sm:aspect-auto sm:min-h-full sm:border-b-0 sm:border-r">
                  {l.photo ? (
                    <img
                      src={l.photo}
                      alt={`${l.name}, ${l.role} of BeanBag`}
                      width={720}
                      height={900}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-panel-2 via-ink to-ink">
                      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(184,249,87,0.14),transparent_60%)]" aria-hidden />
                      <span className="relative font-display text-7xl font-semibold tracking-tight text-white/90" aria-hidden>
                        {l.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="relative flex flex-col justify-center p-8 md:p-12">
                  <p className="font-medium text-lime">{l.role}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">{l.name}</h3>
                  <p className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-zinc-400">{l.bio}</p>
                  {l.linkedin && (
                    <a
                      href={l.linkedin}
                      target="_blank"
                      rel="noopener"
                      aria-label={`${l.name} on LinkedIn`}
                      className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      LinkedIn <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-zinc-400">
            <MapPin className="h-4 w-4 text-lime" />
            Backed by developers, QA, and rollout folks working out of Mumbai.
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

      <ClosingCTA />
    </>
  )
}
