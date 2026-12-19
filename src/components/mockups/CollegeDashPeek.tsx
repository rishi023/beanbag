import { Lock, Sparkles } from 'lucide-react'
import { cn } from '../../lib/utils'

/** Frosted "sneak peek" of CollegeDash with a glowing Coming Soon badge. */
export function CollegeDashPeek({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] shadow-[0_30px_80px_-30px_rgba(139,92,246,0.45)]',
        className,
      )}
    >
      {/* Blurred UI underneath */}
      <div className="pointer-events-none select-none blur-[3px] saturate-150" aria-hidden>
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="grid grid-cols-[64px_1fr] gap-3 p-3.5">
          <div className="space-y-1.5">
            {[1, 0, 0, 0, 0].map((a, i) => (
              <div key={i} className={cn('h-4 rounded', a ? 'bg-violet-400/40' : 'bg-white/[0.06]')} />
            ))}
          </div>
          <div>
            <div className="mb-2 grid grid-cols-3 gap-2">
              {['bg-violet-400/30', 'bg-sky-400/25', 'bg-lime/25'].map((c) => (
                <div key={c} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
                  <div className="mb-1.5 h-1.5 w-8 rounded bg-white/15" />
                  <div className={cn('h-3 w-10 rounded', c)} />
                </div>
              ))}
            </div>
            <div className="flex h-[68px] items-end gap-1 rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
              {[40, 62, 48, 75, 58, 82, 66, 90, 72, 85].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-violet-500/70 to-fuchsia-400/50" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Frosted overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0d0d11]/30 via-[#0d0d11]/50 to-[#0d0d11]/80 backdrop-blur-[2px]">
        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-violet-500/30 blur-xl" aria-hidden />
          <span className="relative inline-flex items-center gap-1.5 rounded-full border border-violet-300/40 bg-violet-500/20 px-3.5 py-1.5 text-xs font-semibold text-violet-100 shadow-[0_0_30px_rgba(139,92,246,0.6)]">
            <Sparkles className="h-3.5 w-3.5" />
            Coming soon
          </span>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
          <Lock className="h-3 w-3" /> Sneak peek · in active development
        </p>
      </div>
    </div>
  )
}
