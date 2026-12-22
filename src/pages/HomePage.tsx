import { ArrowRight, ArrowUpRight, Boxes, Check, GraduationCap, Layers, RefreshCcw, School, Workflow } from 'lucide-react'
import { CollegeDashPeek } from '../components/mockups/CollegeDashPeek'
import { DesignBuildVisual, DiscoveryVisual, LaunchVisual } from '../components/mockups/ProcessVisuals'
import { ParentAppPhone, SchoolDashDashboard, SchoolDashMini } from '../components/mockups/SchoolDashMockups'
import { ContactDetails, LogoStrip, MetricsStrip, Testimonials } from '../components/shared/Blocks'
import { ContactForm } from '../components/shared/ContactForm'
import { Accordion } from '../components/ui/Accordion'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { IconTile } from '../components/ui/Card'
import { Mascot } from '../components/ui/Mascot'
import { Reveal } from '../components/ui/Reveal'
import { Section, SectionHeader } from '../components/ui/Section'
import { accentStyles, collegeDash, schoolDash } from '../data/products'
import { homeTopics, site } from '../data/site'
import { Link } from '../components/ui/Link'
import { useInitialHashScroll } from '../lib/router'
import { usePageMeta } from '../lib/seo'
import { cn } from '../lib/utils'

export function HomePage() {
  usePageMeta({
    path: '/',
    title: 'BeanBag Digi Studio | Custom Software & Product Studio',
    description:
      'BeanBag Digi Studio designs and builds custom web and mobile software for businesses, alongside our flagship education platforms SchoolDash and CollegeDash.',
  })
  useInitialHashScroll()

  return (
    <>
      <Hero />
      <LogoStrip />
      <Products />
      <Impact />
      <Services />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}

/* ---------------------------------------------------------------- Hero */

function Hero() {
  return (
    <section className="relative overflow-x-clip pt-32 pb-8 md:pt-40 lg:pb-12">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-8">
        <div className="animate-fade-up">
          <Badge dot="lime" className="mb-8">
            Product &amp; Software Studio
          </Badge>
          <h1 className="font-display text-[3.4rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl xl:text-[6.25rem]">
            <span className="block text-white">Design.</span>
            <span className="block text-white">Technology.</span>
            <span className="block bg-gradient-to-r from-lime via-lime to-emerald-300 bg-clip-text text-transparent">Systems.</span>
          </h1>
          <p className="mt-8 max-w-lg text-pretty text-lg leading-relaxed text-zinc-400 sm:text-xl">
            The studio behind <span className="text-white">SchoolDash</span>, <span className="text-white">CollegeDash</span>,
            and focused digital products for growing teams.
          </p>
          <div className="mt-10">
            <ButtonLink to="/contact" size="lg">
              Book a Call <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
          </div>
          <p className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500">
            {['100% in-house engineering', 'Web, iOS & Android', 'Based in Mumbai'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-lime" /> {t}
              </span>
            ))}
          </p>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-2xl animate-fade-up [animation-delay:200ms] lg:max-w-none">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.35),rgba(139,92,246,0.15)_50%,transparent)] blur-2xl" aria-hidden />

      <div className="relative sm:pr-12 lg:[transform:perspective(2000px)_rotateY(-8deg)_rotateX(4deg)]">
        <SchoolDashDashboard />
      </div>

      <ParentAppPhone className="absolute -bottom-12 right-0 z-20 hidden animate-float sm:block lg:-right-4" />

      <div className="absolute -left-4 -top-6 z-20 hidden animate-float rounded-2xl border border-white/10 bg-panel/90 p-3 shadow-2xl backdrop-blur-md [animation-delay:1s] sm:block lg:-left-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/15">
            <School className="h-4 w-4 text-sky-300" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">Live</p>
            <p className="text-sm font-semibold text-white">SchoolDash</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 left-6 z-20 hidden animate-float rounded-2xl border border-white/10 bg-panel/90 p-3 shadow-2xl backdrop-blur-md [animation-delay:2s] md:block">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/15">
            <GraduationCap className="h-4 w-4 text-violet-300" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">Coming soon</p>
            <p className="text-sm font-semibold text-white">CollegeDash</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------ Products */

function Products() {
  const sd = accentStyles[schoolDash.accent]
  const cd = accentStyles[collegeDash.accent]
  return (
    <Section id="products">
      <SectionHeader eyebrow="Our products" title="Products we own, run, and stand behind." />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* SchoolDash */}
        <Reveal as="article" className="h-full">
          <div className={cn('group card-sheen relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line p-7 transition-colors md:p-9', sd.hoverBorder)}>
            <div className={cn('pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl', sd.glow)} aria-hidden />
            <ProductMeta chip={sd.chip} dot="bg-lime" label={`Live • ${schoolDash.segment}`} />
            <h3 className="relative mt-6 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">{schoolDash.name}</h3>
            <p className={cn('relative mt-1.5 font-medium', sd.text)}>{schoolDash.subtitle}</p>
            <p className="relative mt-4 text-pretty leading-relaxed text-zinc-400">{schoolDash.description}</p>
            <div className="relative my-8 transition-transform duration-500 group-hover:-translate-y-1">
              <SchoolDashMini />
            </div>
            <FeatureList items={schoolDash.features} check={sd.text} />
            <div className="relative mt-auto pt-8">
              <ButtonLink to={site.schoolDashUrl} variant="white">
                Visit SchoolDash <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        {/* CollegeDash */}
        <Reveal as="article" delay={120} className="h-full">
          <div className={cn('group card-sheen relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line p-7 transition-colors md:p-9', cd.hoverBorder)}>
            <div className={cn('pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl', cd.glow)} aria-hidden />
            <ProductMeta chip={cd.chip} dot="bg-violet-300" label={`Coming soon • ${collegeDash.segment}`} />
            <h3 className="relative mt-6 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">{collegeDash.name}</h3>
            <p className={cn('relative mt-1.5 font-medium', cd.text)}>{collegeDash.subtitle}</p>
            <p className="relative mt-4 text-pretty leading-relaxed text-zinc-400">{collegeDash.description}</p>
            <div className="relative my-8 transition-transform duration-500 group-hover:-translate-y-1">
              <CollegeDashPeek className="h-[232px]" />
            </div>
            <FeatureList items={collegeDash.features} check={cd.text} />
            <div className="relative mt-auto pt-8">
              <ButtonLink to="/?topic=collegedash#contact" variant="secondary" className="border-violet-400/30 hover:border-violet-300/60">
                Join Early Access Waitlist <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function ProductMeta({ chip, dot, label }: { chip: string; dot: string; label: string }) {
  return (
    <span className={cn('relative inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]', chip)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', dot)} />
      {label}
    </span>
  )
}

function FeatureList({ items, check }: { items: string[]; check: string }) {
  return (
    <ul className="relative grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
          <Check className={cn('mt-0.5 h-4 w-4 shrink-0', check)} />
          {f}
        </li>
      ))}
    </ul>
  )
}

/* -------------------------------------------------------------- Impact */

function Impact() {
  return (
    <Section id="standards" className="pt-0 md:pt-4">
      <SectionHeader eyebrow="Why teams trust us" title="Reliability and standards." align="center" />
      <MetricsStrip />
    </Section>
  )
}

/* ------------------------------------------------------------ Services */

const services = [
  {
    icon: Layers,
    title: 'Custom Management Software & ERPs',
    desc: 'When generic software falls short of how a company runs, we build a custom platform around its core business processes.',
  },
  {
    icon: Boxes,
    title: 'SaaS Product Development',
    desc: 'We take subscription software from concept to release, bringing practical experience from running our own live platforms to multi-tenant architecture.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation & Operational Portals',
    desc: 'We build shared portals and rule-based automation that support external collaboration across your existing systems.',
  },
  {
    icon: RefreshCcw,
    title: 'Software Modernization & Integrations',
    desc: 'We rebuild aging internal software and unify disconnected business systems into one connected infrastructure without interrupting daily operations.',
  },
]

function Services() {
  return (
    <Section id="services" glow>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <SectionHeader
          className="mb-0 lg:sticky lg:top-32 lg:self-start"
          eyebrow="What we do"
          title="Thoughtful systems for complex operations."
          description="Off-the-shelf tools force you to change how you work. We build custom business software and platforms shaped around your exact operations."
        >
          <div className="flex items-center justify-between gap-4 lg:block">
            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-lime"
            >
              Explore our services <ArrowRight className="h-4 w-4" />
            </Link>
            <Mascot pose="building" className="-mb-6 mt-2 w-32 shrink-0 sm:w-40 lg:-ml-6 lg:mb-0 lg:mt-6 lg:w-56" />
          </div>
        </SectionHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className={cn(i % 2 === 1 && 'sm:translate-y-10')}>
              <div className="group card-sheen relative h-full overflow-hidden rounded-3xl border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lime/25">
                <div className="pointer-events-none absolute inset-x-0 -bottom-24 h-40 bg-lime/0 blur-3xl transition-colors duration-500 group-hover:bg-lime/10" aria-hidden />
                <div className="flex items-center justify-between">
                  <IconTile>
                    <s.icon className="h-5 w-5" />
                  </IconTile>
                  <span className="font-display text-sm text-zinc-600">0{i + 1}</span>
                </div>
                <h3 className="mt-10 font-display text-xl font-semibold tracking-tight text-white">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------- Process */

const steps = [
  {
    n: '01',
    title: 'Discovery & Architecture',
    desc: 'We map out your business goals, user journeys, and technical requirements before writing a single line of code.',
    visual: <DiscoveryVisual />,
  },
  {
    n: '02',
    title: 'Architecture & Engineering',
    desc: 'We build and test your software in structured sprints with weekly progress demos.',
    visual: <DesignBuildVisual />,
  },
  {
    n: '03',
    title: 'Launch & Ongoing Support',
    desc: 'We deploy your product to secure cloud infrastructure and provide continuous updates, monitoring, and support.',
    visual: <LaunchVisual />,
  },
]

function Process() {
  return (
    <Section id="process" className="md:pt-44">
      <SectionHeader eyebrow="Our process" title="From idea to production in three steps" align="center" />
      <div className="relative grid gap-5 lg:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="card-sheen relative flex h-full flex-col rounded-3xl border border-line p-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-lime/30 bg-ink font-display text-sm font-semibold text-lime">
                  {s.n}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              {s.visual}
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">{s.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-400">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ----------------------------------------------------------------- FAQ */

const faqs = [
  {
    question: 'How do you price projects?',
    answer:
      'Most projects are scoped as a fixed-price milestone build for a clear v1 launch, followed by optional monthly support as you scale.',
  },
  {
    question: 'What happens after our product launches?',
    answer:
      'We stay on for cloud hosting, security monitoring, bug fixes, and iterative feature updates — or hand everything over cleanly to your internal team.',
  },
  {
    question: 'Who owns the source code and intellectual property?',
    answer:
      'You do. Once the project is completed and handed over, 100% of the source code, design files, and intellectual property belong entirely to your business.',
  },
  {
    question: 'Can you step in to fix or rebuild an existing product?',
    answer:
      'Yes. Whether you have an outdated internal tool or an early prototype that needs proper architecture to scale, we can audit, refactor, or rebuild it for real-world production.',
  },
  {
    question: 'What is SchoolDash, and how does it work?',
    answer: (
      <>
        SchoolDash is our subscription-based school management system for K-12 institutions. It brings attendance, fee
        collection, exams, timetables, and parent communication into one platform. You can explore the full product and
        book a school demo at{' '}
        <a href={site.schoolDashUrl} target="_blank" rel="noopener" className="text-white underline decoration-lime/50 underline-offset-4 hover:decoration-lime">
          schooldash.in
        </a>
        .
      </>
    ),
  },
  {
    question: 'When is CollegeDash launching?',
    answer:
      'CollegeDash is currently in active development. Colleges and higher-education institutions interested in early pilot access can join the waitlist using the contact form below.',
  },
]

function FAQ() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader
          className="mb-0 lg:sticky lg:top-32 lg:self-start"
          eyebrow="FAQ"
          title="Questions, answered."
          description="About working with our studio, and about our education products."
        >
          <Mascot pose="curious" className="-mb-8 ml-auto mt-2 w-32 sm:w-40 lg:-ml-6 lg:mb-0 lg:mt-4 lg:w-60" />
        </SectionHeader>
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------- Contact */

function Contact() {
  return (
    <Section id="contact" className="pb-32">
      <div className="relative">
        <Mascot pose="peeking" className="absolute -top-[4.6rem] right-5 w-28 sm:-top-[6rem] sm:w-36 md:-top-[7.5rem] md:right-8 md:w-48 lg:right-24" />
        <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-panel">
          <div className="lime-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="relative grid lg:grid-cols-[1.25fr_0.75fr]">
            <div className="p-7 sm:p-10 md:p-14">
              <SectionHeader
                className="mb-10 md:mb-12"
                eyebrow="Get in touch"
                title="What are we solving next?"
                description="Share a few details below. Someone from our team will get back to you within 24 hours."
              />
              <ContactForm
                topics={homeTopics}
                detailsLabel="Project or inquiry details"
                detailsPlaceholder="Tell us briefly what you're looking to build or ask..."
                submitLabel="Send Message"
                successMessage="Thanks for reaching out. Someone from our team will get back to you within 24 hours."
              />
            </div>
            <div className="border-t border-line bg-ink/40 p-7 sm:p-10 md:p-14 lg:border-l lg:border-t-0">
              <p className="mb-8 font-display text-xl font-semibold text-white">Reach us directly</p>
              <ContactDetails />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
