import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { type FormEvent, useEffect, useState } from 'react'
import { site, whatsappLink } from '../../data/site'
import { useLocation } from '../../lib/router'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'

interface ContactFormProps {
  topics: { id: string; label: string }[]
  detailsLabel: string
  detailsPlaceholder: string
  submitLabel: string
  successMessage: string
  className?: string
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputClass =
  'peer h-12 w-full rounded-xl border border-line-strong bg-ink/70 px-4 text-[15px] text-white placeholder:text-zinc-600 transition-colors hover:border-zinc-600 focus:border-lime/60 focus:outline-none focus:ring-4 focus:ring-lime/10'

function Field({ id, label, optional, children }: { id: string; label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center justify-between text-sm font-medium text-zinc-300">
        {label}
        {optional && <span className="text-xs font-normal text-zinc-500">Optional</span>}
      </label>
      {children}
    </div>
  )
}

export function ContactForm({
  topics,
  detailsLabel,
  detailsPlaceholder,
  submitLabel,
  successMessage,
  className,
}: ContactFormProps) {
  const { search } = useLocation()
  const requestedTopic = search.get('topic')
  const [topic, setTopic] = useState<string | null>(null)
  const [topicError, setTopicError] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [lastMessage, setLastMessage] = useState('')

  // Pre-select a topic from ?topic=… (e.g. CollegeDash "Request Early Access").
  useEffect(() => {
    if (requestedTopic && topics.some((t) => t.id === requestedTopic)) setTopic(requestedTopic)
  }, [requestedTopic, topics])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!topic) {
      setTopicError(true)
      return
    }
    const data = new FormData(e.currentTarget)
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      topic: topics.find((t) => t.id === topic)?.label ?? topic,
      details: String(data.get('details') ?? '').trim(),
    }
    const message = [
      `Hi BeanBag, I'm ${payload.name}.`,
      `Regarding: ${payload.topic}`,
      payload.details && `Details: ${payload.details}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
    ]
      .filter(Boolean)
      .join('\n')
    setLastMessage(message)

    if (!site.formEndpoint) {
      window.open(whatsappLink(message), '_blank', 'noopener')
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className={cn('flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-lime/20 bg-lime/[0.04] p-10 text-center', className)}>
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-lime/15 text-lime">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="font-display text-2xl font-semibold text-white">Message received</p>
        <p className="mt-3 max-w-sm text-zinc-400">{successMessage}</p>
        {!site.formEndpoint && (
          <a
            href={whatsappLink(lastMessage)}
            target="_blank"
            rel="noopener"
            className="mt-6 text-sm text-zinc-500 underline decoration-zinc-700 underline-offset-4 hover:text-white"
          >
            WhatsApp didn&apos;t open? Tap here to send it.
          </a>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-5', className)} noValidate={false}>
      <Field id="name" label="Name">
        <input id="name" name="name" required autoComplete="name" placeholder="Your full name" className={inputClass} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone / WhatsApp">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[+0-9 ()-]{8,}"
            title="Please enter a valid phone number"
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </Field>
        <Field id="email" label="Email">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2.5 text-sm font-medium text-zinc-300">What is this regarding?</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup">
          {topics.map((t) => {
            const active = topic === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setTopic(t.id)
                  setTopicError(false)
                }}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/50',
                  active
                    ? 'border-lime bg-lime text-ink shadow-[0_0_24px_-6px_rgba(184,249,87,0.6)]'
                    : 'border-line-strong bg-white/[0.02] text-zinc-300 hover:border-zinc-500 hover:text-white',
                )}
              >
                {t.label}
              </button>
            )
          })}
        </div>
        {topicError && <p className="mt-2 text-sm text-amber-300">Pick one so we can route you to the right person.</p>}
      </fieldset>

      <Field id="details" label={detailsLabel} optional>
        <textarea
          id="details"
          name="details"
          rows={4}
          placeholder={detailsPlaceholder}
          className={cn(inputClass, 'h-auto resize-none py-3')}
        />
      </Field>

      {status === 'error' && (
        <p className="rounded-xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-sm text-amber-200">
          Something went wrong sending that. Please try again, or{' '}
          <a href={whatsappLink(lastMessage)} target="_blank" rel="noopener" className="underline underline-offset-2">
            send it on WhatsApp
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {submitLabel}
          {status !== 'sending' && <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />}
        </Button>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <MessageCircle className="h-4 w-4 text-lime" /> Or chat on WhatsApp
        </a>
      </div>
    </form>
  )
}
