import { useScrollReveal } from '../../hooks/useScrollReveal'
import { cn } from '../../lib/utils'

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Delay in ms, for staggering siblings. */
  delay?: number
  as?: 'div' | 'li' | 'article'
}

/** Fades and lifts its children into view the first time they scroll on screen. */
export function Reveal({ children, className, delay = 0, as: Tag = 'div' }: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn(
        'transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
