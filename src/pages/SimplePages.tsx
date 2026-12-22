import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { Mascot } from '../components/ui/Mascot'
import { Eyebrow } from '../components/ui/Section'
import { site } from '../data/site'
import { usePageMeta } from '../lib/seo'

function SimplePage({
  eyebrow,
  title,
  children,
  mascot,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
  mascot?: boolean
}) {
  return (
    <section className="relative overflow-hidden pt-40 pb-32 md:pt-48">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
        {mascot && <Mascot pose="curious" className="-ml-8 -mb-6 w-52" />}
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">{title}</h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-zinc-400">{children}</div>
        <ButtonLink to="/" variant="secondary" className="mt-12">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </ButtonLink>
      </div>
    </section>
  )
}

/*
 * Legal pages: replace the body with your actual policy text before launch.
 * We intentionally don't ship boilerplate legal copy.
 */

export function PrivacyPage() {
  usePageMeta({ path: '/privacy', title: 'Privacy Policy | BeanBag', description: `Privacy policy for ${site.legalName}.` })
  return (
    <SimplePage eyebrow="Legal" title="Privacy Policy">
      <p>
        {site.legalName} respects your privacy. Information you share through this website (such as your name, phone
        number and email) is used only to respond to your inquiry.
      </p>
      <p>
        For questions about how we handle data, or to request a copy of our full privacy policy, write to{' '}
        <a href={`mailto:${site.email}`} className="text-white underline decoration-lime/50 underline-offset-4">
          {site.email}
        </a>
        .
      </p>
    </SimplePage>
  )
}

export function TermsPage() {
  usePageMeta({ path: '/terms', title: 'Terms of Service | BeanBag', description: `Terms of service for ${site.legalName}.` })
  return (
    <SimplePage eyebrow="Legal" title="Terms of Service">
      <p>
        Project work with {site.legalName} is governed by the written agreement signed for each engagement. Product
        subscriptions (SchoolDash, CollegeDash) are governed by the terms provided with each product.
      </p>
      <p>
        For a copy of our standard terms, write to{' '}
        <a href={`mailto:${site.email}`} className="text-white underline decoration-lime/50 underline-offset-4">
          {site.email}
        </a>
        .
      </p>
    </SimplePage>
  )
}

export function NotFoundPage() {
  usePageMeta({ path: '/404', title: 'Page not found | BeanBag', description: 'This page does not exist.' })
  return (
    <SimplePage eyebrow="404" title="This page wandered off." mascot>
      <p>The link may be broken or the page may have moved. Head back home, or reach out and we&apos;ll point you the right way.</p>
    </SimplePage>
  )
}
