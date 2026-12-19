import { cn } from '../../lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ children, className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'card-sheen relative rounded-2xl border border-line p-6',
        hover && 'transition-all duration-300 hover:-translate-y-1 hover:border-line-strong',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/** Icon tile used across feature/service cards. */
export function IconTile({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white/[0.04] text-lime',
        className,
      )}
    >
      {children}
    </div>
  )
}
