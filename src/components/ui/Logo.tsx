import { cn } from '../../lib/utils'

interface LogoProps {
  showWordmark?: boolean
  size?: 'sm' | 'md'
  className?: string
}

export function Logo({ showWordmark = true, size = 'md', className }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex shrink-0 items-center justify-center bg-white font-display font-extrabold text-black',
          size === 'sm' ? 'h-6 w-6 rounded-[5px] text-[10px]' : 'h-8 w-8 rounded-lg text-[13px]',
        )}
        aria-hidden
      >
        BB
      </span>
      {showWordmark && (
        <span className="font-display text-[17px] font-bold tracking-tight text-white">BeanBag</span>
      )}
    </span>
  )
}
