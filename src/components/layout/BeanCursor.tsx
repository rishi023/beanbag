import { useEffect, useRef, useState } from 'react'

const OFFSET_X = 18
const OFFSET_Y = 20
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, summary'

/**
 * Bean, the mascot, trails the pointer like a little companion. The native
 * cursor stays visible. Only on devices with a fine pointer and when the user
 * hasn't asked for reduced motion.
 */
export function BeanCursor() {
  const [enabled, setEnabled] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const eyesRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(fine.matches && !reduced.matches)
    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = rootRef.current
    const eyes = eyesRef.current
    if (!root || !eyes) return

    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    const vel = { x: 0, y: 0 }
    let visible = false
    let hovering = false
    let frame = 0

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX + OFFSET_X
      target.y = e.clientY + OFFSET_Y
      if (!visible) {
        visible = true
        pos.x = target.x
        pos.y = target.y
        root.style.opacity = '1'
      }
      const over = e.target instanceof Element && e.target.closest(INTERACTIVE) !== null
      if (over !== hovering) {
        hovering = over
        root.dataset.hover = over ? 'true' : 'false'
      }
    }
    const onLeave = () => {
      visible = false
      root.style.opacity = '0'
    }
    const onDown = () => (root.dataset.pressed = 'true')
    const onUp = () => (root.dataset.pressed = 'false')

    const tick = () => {
      // Critically-damped-ish spring toward the pointer.
      vel.x = (vel.x + (target.x - pos.x) * 0.09) * 0.72
      vel.y = (vel.y + (target.y - pos.y) * 0.09) * 0.72
      pos.x += vel.x
      pos.y += vel.y
      const tilt = Math.max(-14, Math.min(14, vel.x * 1.2))
      root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg)`
      // Eyes look where the bean is heading.
      const lx = Math.max(-2.2, Math.min(2.2, vel.x * 0.35))
      const ly = Math.max(-1.6, Math.min(1.6, vel.y * 0.35))
      eyes.setAttribute('transform', `translate(${lx.toFixed(2)} ${ly.toFixed(2)})`)
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={rootRef}
      className="bean-cursor pointer-events-none fixed left-0 top-0 z-[100] opacity-0 transition-opacity duration-300"
      aria-hidden
    >
      <div className="bean-cursor__body">
        <svg width="30" height="36" viewBox="0 0 40 48" fill="none">
          <defs>
            <radialGradient id="bean-body" cx="34%" cy="22%" r="85%">
              <stop offset="0" stopColor="#3b3b42" />
              <stop offset="0.45" stopColor="#151518" />
              <stop offset="1" stopColor="#040405" />
            </radialGradient>
          </defs>
          <path
            d="M20 2C30.5 2 37 9.5 37 20v14c0 7.5-6.5 12-17 12S3 41.5 3 34V20C3 9.5 9.5 2 20 2Z"
            fill="url(#bean-body)"
            stroke="rgba(184,249,87,0.4)"
            strokeWidth="1"
          />
          <rect x="7.5" y="12" width="25" height="15" rx="7.5" fill="#050506" stroke="rgba(255,255,255,0.1)" strokeWidth="0.75" />
          <g ref={eyesRef}>
            <g className="bean-cursor__eyes">
              <rect x="12" y="18.2" width="5.5" height="2.6" rx="1.3" fill="#b8f957" />
              <rect x="22.5" y="18.2" width="5.5" height="2.6" rx="1.3" fill="#b8f957" />
            </g>
          </g>
          <ellipse cx="13.5" cy="7.5" rx="5" ry="2.2" fill="#fff" opacity="0.2" />
          <circle cx="29" cy="37" r="0.9" fill="#b8f957" opacity="0.8" />
        </svg>
      </div>
    </div>
  )
}
