import { useEffect, useSyncExternalStore } from 'react'

/**
 * Minimal client-side router (History API). The site has a handful of static
 * pages, so a full routing library isn't needed. Hosting must serve index.html
 * for unknown paths (SPA fallback) — Vite dev/preview already do this.
 */

const NAV_EVENT = 'app:navigate'

function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback)
  window.addEventListener(NAV_EVENT, callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener(NAV_EVENT, callback)
  }
}

const getLocation = () => window.location.pathname + window.location.search + window.location.hash

export function useLocation() {
  const href = useSyncExternalStore(subscribe, getLocation)
  const url = new URL(href, window.location.origin)
  return {
    pathname: normalizePath(url.pathname),
    search: url.searchParams,
    hash: url.hash.replace('#', ''),
  }
}

export function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1)
  return path
}

export function navigate(to: string) {
  const url = new URL(to, window.location.origin)
  const samePage = normalizePath(url.pathname) === normalizePath(window.location.pathname)

  if (to !== getLocation()) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new Event(NAV_EVENT))
  }

  if (url.hash) {
    // Wait for the target page to render before scrolling to the anchor.
    requestAnimationFrame(() => scrollToId(url.hash.slice(1), samePage))
  } else if (!samePage || !url.search) {
    window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'instant' })
  }
}

export function scrollToId(id: string, smooth = true) {
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
}

/** Scroll to the URL hash on first load (deep links like /#products). */
export function useInitialHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => scrollToId(id, false))
  }, [])
}
