import { type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { navigate } from '../../lib/router'

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

/** Internal links go through the router; external links open in a new tab. */
export function Link({ to, onClick, children, ...props }: LinkProps) {
  const external = /^(https?:|mailto:|tel:)/.test(to)

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (external || e.defaultPrevented) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a
      href={to}
      onClick={handleClick}
      {...(external && to.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
      {...props}
    >
      {children}
    </a>
  )
}
