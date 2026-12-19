import { MessageCircle } from 'lucide-react'
import { ContactDetails } from '../components/shared/Blocks'
import { ContactForm } from '../components/shared/ContactForm'
import { Eyebrow } from '../components/ui/Section'
import { contactTopics, whatsappLink } from '../data/site'
import { usePageMeta } from '../lib/seo'

export function ContactPage() {
  usePageMeta({
    path: '/contact',
    title: 'Contact BeanBag — Software Company in Thane',
    description:
      'Reach BeanBag in Thane West for custom management software, ERPs, SaaS products, system integrations, or CollegeDash early access.',
  })

  return (
    <section className="relative overflow-hidden pt-36 pb-28 md:pt-44">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="animate-fade-up max-w-3xl">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Say hello. <span className="text-zinc-500">Keep it short.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Leave your number and email for a callback, or message us straight on WhatsApp. We get back within one
            business day.
          </p>
        </div>

        <div className="mt-16 grid gap-6 animate-fade-up [animation-delay:150ms] lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-[2rem] border border-line-strong bg-panel/90 p-7 backdrop-blur sm:p-10">
            <ContactForm
              topics={contactTopics}
              detailsLabel="Anything else?"
              detailsPlaceholder="A line or two is plenty."
              submitLabel="Send Details"
              successMessage="Got it. Someone from our team will call or write back within one business day."
            />
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-line bg-panel/60 p-7 sm:p-10">
              <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight text-white">Or reach us directly.</h2>
              <ContactDetails />
            </div>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="group flex items-center gap-4 rounded-[2rem] border border-lime/25 bg-lime/[0.06] p-6 transition-colors hover:border-lime/50 hover:bg-lime/[0.1]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-ink">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-white">Chat on WhatsApp</p>
                <p className="text-sm text-zinc-400">Fastest way to reach the team</p>
              </div>
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
