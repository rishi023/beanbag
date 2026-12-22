import { ArrowRight, ArrowUpRight, ChevronDown, GraduationCap, Menu, School, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { collegeDashWaitlistHref, schoolDashHref } from '../../data/products'
import { useLocation } from '../../lib/router'
import { Link } from '../ui/Link'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

const productLinks = [
  {
    to: schoolDashHref,
    icon: School,
    name: 'SchoolDash',
    meta: 'Live',
    desc: 'School management system for K-12',
    external: true,
    tone: 'bg-sky-400/15 text-sky-300',
  },
  {
    to: collegeDashWaitlistHref,
    icon: GraduationCap,
    name: 'CollegeDash',
    meta: 'Coming soon',
    desc: 'College ERP · join the early access waitlist',
    external: false,
    tone: 'bg-violet-400/15 text-violet-300',
  },
]

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
]

export function Header() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false)
    setProductsOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openProducts = () => {
    window.clearTimeout(closeTimer.current)
    setProductsOpen(true)
  }
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setProductsOpen(false), 120)
  }

  const linkClass = (active: boolean) =>
    cn(
      'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
      active ? 'text-white' : 'text-zinc-400 hover:text-white',
    )

  const activeDot = <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-lime" />

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={cn(
            'mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border pl-5 pr-2 transition-all duration-300',
            scrolled || mobileOpen
              ? 'border-line-strong bg-ink/75 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl'
              : 'border-transparent bg-transparent',
          )}
        >
          <Link to="/" className="flex shrink-0 items-center" aria-label="BeanBag home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
            <Link to="/" className={linkClass(pathname === '/')}>
              Home
              {pathname === '/' && activeDot}
            </Link>

            <div className="relative" onMouseEnter={openProducts} onMouseLeave={scheduleClose}>
              <button
                type="button"
                className={cn(linkClass(pathname === '/products'), 'inline-flex items-center gap-1')}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((o) => !o)}
              >
                Products
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', productsOpen && 'rotate-180')} />
                {pathname === '/products' && activeDot}
              </button>

              <div
                className={cn(
                  'absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 transition-all duration-200',
                  productsOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <div className="overflow-hidden rounded-2xl border border-line-strong bg-panel/95 p-2 shadow-2xl backdrop-blur-xl">
                  {productLinks.map((p) => (
                    <Link
                      key={p.name}
                      to={p.to}
                      className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.05]"
                    >
                      <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', p.tone)}>
                        <p.icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 text-sm font-semibold text-white">
                          {p.name}
                          <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                            {p.meta}
                          </span>
                          {p.external && <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-zinc-500 group-hover:text-white" />}
                        </span>
                        <span className="mt-0.5 block text-xs text-zinc-500">{p.desc}</span>
                      </span>
                    </Link>
                  ))}
                  <Link
                    to="/products"
                    className="mt-1 flex items-center justify-between rounded-xl border-t border-line px-3 py-2.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    All products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link key={link.to} to={link.to} className={linkClass(pathname === link.to)}>
                {link.label}
                {pathname === link.to && activeDot}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="liquid-glass group/btn hidden h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/60 sm:inline-flex"
            >
              Start a Project
              <ArrowRight className="h-3.5 w-3.5 text-lime transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn('fixed inset-0 z-40 md:hidden', mobileOpen ? 'pointer-events-auto' : 'pointer-events-none')}
        aria-hidden={!mobileOpen}
      >
        <div
          className={cn('absolute inset-0 bg-ink/80 backdrop-blur-md transition-opacity duration-300', mobileOpen ? 'opacity-100' : 'opacity-0')}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={cn(
            'absolute inset-x-3 top-[4.75rem] rounded-3xl border border-line-strong bg-panel p-3 shadow-2xl transition-all duration-300',
            mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0',
          )}
          aria-label="Mobile navigation"
        >
          {navLinks.slice(0, 1).map((l) => (
            <Link key={l.to} to={l.to} className="block rounded-2xl px-4 py-3 text-base font-medium text-zinc-200 hover:bg-white/5">
              {l.label}
            </Link>
          ))}
          <p className="px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">Products</p>
          {productLinks.map((p) => (
            <Link key={p.name} to={p.to} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 hover:bg-white/5">
              <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', p.tone)}>
                <p.icon className="h-4 w-4" />
              </span>
              <span className="text-base font-medium text-zinc-200">{p.name}</span>
              <span className="text-xs text-zinc-500">{p.meta}</span>
              {p.external && <ArrowUpRight className="ml-auto h-4 w-4 text-zinc-500" />}
            </Link>
          ))}
          <div className="my-2 h-px bg-line" />
          {[{ label: 'All products', to: '/products' }, ...navLinks.slice(1)].map((l) => (
            <Link key={l.to} to={l.to} className="block rounded-2xl px-4 py-3 text-base font-medium text-zinc-200 hover:bg-white/5">
              {l.label}
            </Link>
          ))}
          <ButtonLink to="/contact" size="lg" className="mt-2 w-full">
            Start a Project <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </nav>
      </div>
    </>
  )
}
