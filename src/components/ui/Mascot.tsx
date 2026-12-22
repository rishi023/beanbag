import { cn } from '../../lib/utils'

export type MascotPose = 'sitting' | 'building' | 'peeking' | 'approved' | 'curious'

/** Bean, the BeanBag mascot. Decorative: edges fade into the dark page. */
export function Mascot({ pose, className }: { pose: MascotPose; className?: string }) {
  return (
    <img
      src={`/mascot/${pose}.webp`}
      alt=""
      aria-hidden
      width={640}
      height={640}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn('mascot-fade pointer-events-none block select-none', className)}
    />
  )
}
