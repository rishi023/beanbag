import { cn } from '../../lib/utils'
import { Reveal } from './Reveal'

interface SectionProps {
  id?: string
  children: React.ReactNode
  className?: string
  containerClassName?: string
  glow?: boolean
}

export function Section({ id, children, className, containerClassName, glow = false }: SectionProps) {
  return (
    <section id={id} className={cn('relative py-24 md:py-32', className)}>
      {glow && <div className="section-glow pointer-events-none absolute inset-0" aria-hidden />}
      <div className={cn('relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime',
        className,
      )}
    >
      <span className="h-px w-5 bg-lime/60" aria-hidden />
      {children}
    </p>
  )
}

interface SectionHeaderProps {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
  children?: React.ReactNode
}

export function SectionHeader({ eyebrow, title, description, align = 'left', className, children }: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        'mb-14 md:mb-20',
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-[3.5rem] md:leading-[1.05]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">{description}</p>
      )}
      {children}
    </Reveal>
  )
}
