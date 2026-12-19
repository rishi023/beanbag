import { cn } from '../../lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  /** Show a pulsing status dot. */
  dot?: 'lime' | 'sky' | 'violet' | 'amber'
}

const dotColor = {
  lime: 'bg-lime',
  sky: 'bg-sky-400',
  violet: 'bg-violet-400',
  amber: 'bg-amber-400',
}

export function Badge({ children, className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 text-xs font-medium tracking-wide text-zinc-300',
        className,
      )}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className={cn('absolute inline-flex h-full w-full animate-ping rounded-full opacity-70', dotColor[dot])} />
          <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', dotColor[dot])} />
        </span>
      )}
      {children}
    </span>
  )
}
