import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { Link } from './Link'
import { cn } from '../../lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'white'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-lime text-ink shadow-[0_0_0_1px_rgba(184,249,87,0.4),0_8px_30px_-8px_rgba(184,249,87,0.5)] hover:bg-lime-strong hover:shadow-[0_0_0_1px_rgba(184,249,87,0.6),0_10px_40px_-6px_rgba(184,249,87,0.6)] focus-visible:ring-lime/60',
  white: 'bg-white text-ink hover:bg-zinc-200 focus-visible:ring-white/50',
  secondary:
    'border border-line-strong bg-white/[0.03] text-white backdrop-blur hover:border-white/25 hover:bg-white/[0.07] focus-visible:ring-white/30',
  ghost: 'text-zinc-400 hover:bg-white/5 hover:text-white focus-visible:ring-white/30',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

const base =
  'group/btn inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(base, variantStyles[variant], sizeStyles[size], className)
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => (
    <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...props} />
  ),
)
Button.displayName = 'Button'

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  variant?: ButtonVariant
  size?: ButtonSize
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className, ...props }: ButtonLinkProps) {
  return <Link to={to} className={buttonClasses(variant, size, className)} {...props} />
}
