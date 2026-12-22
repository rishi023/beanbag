import { useId } from 'react'
import { cn } from '../../lib/utils'

interface LogoProps {
  showWordmark?: boolean
  size?: 'sm' | 'md'
  className?: string
}

/** The lime "b." mark, drawn as vector so it stays crisp at any size. */
export function LogoMark({ className }: { className?: string }) {
  const maskId = useId()
  return (
    <svg viewBox="0 0 446 463" className={className} aria-hidden fill="none">
      <defs>
        <mask id={maskId}>
          <rect width="446" height="463" fill="#fff" />
          <circle cx="177" cy="287" r="72" fill="#000" />
        </mask>
      </defs>
      <g fill="#b8f957" mask={`url(#${maskId})`}>
        <circle cx="64" cy="64" r="54" />
        <rect x="10" y="64" width="108" height="224" />
        <circle cx="176" cy="288" r="166" />
      </g>
      <circle cx="389" cy="387" r="47" fill="#5f5f5f" />
    </svg>
  )
}

export function Logo({ showWordmark = true, size = 'md', className }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <LogoMark className={cn('shrink-0', size === 'sm' ? 'h-5 w-5' : 'h-7 w-7')} />
      {showWordmark && (
        <span className="font-display text-[17px] font-bold tracking-tight text-white">BeanBag</span>
      )}
    </span>
  )
}
