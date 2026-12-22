import { ArrowRight, Check, Cloud, Database, FileText, Plus, Rocket, ShieldCheck } from 'lucide-react'
import { cn } from '../../lib/utils'

const frame = 'relative h-44 overflow-hidden rounded-xl border border-line bg-ink/80 p-4'

/** Step 01 — a mapped system blueprint (industry-neutral). */
export function DiscoveryVisual() {
  const nodes = [
    { icon: Plus, label: 'Intake' },
    { icon: FileText, label: 'Permissions' },
    { icon: Check, label: 'Approval' },
    { icon: Database, label: 'Ledger' },
  ]
  return (
    <div className={frame} aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <p className="relative mb-4 text-[10px] font-medium uppercase tracking-widest text-zinc-500">System blueprint · v1.0</p>
      <div className="relative flex items-center justify-between">
        {nodes.map((n, i) => (
          <div key={n.label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg border',
                  i === 2 ? 'border-lime/40 bg-lime/10 text-lime' : 'border-line-strong bg-panel text-zinc-300',
                )}
              >
                <n.icon className="h-4 w-4" />
              </div>
              <span className="text-[9px] text-zinc-400">{n.label}</span>
            </div>
            {i < nodes.length - 1 && <div className="mx-1 mb-4 h-px w-4 border-t border-dashed border-zinc-600 sm:w-6" />}
          </div>
        ))}
      </div>
      <div className="relative mt-4 flex gap-1.5">
        {['Scope', 'Roles', 'Data model', 'APIs'].map((t) => (
          <span key={t} className="rounded-full border border-line-strong bg-white/[0.03] px-2 py-0.5 text-[9px] text-zinc-400">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Step 02 — wireframe becoming finished UI. */
export function DesignBuildVisual() {
  return (
    <div className={cn(frame, 'grid grid-cols-2 gap-3')} aria-hidden>
      {/* Wireframe */}
      <div className="rounded-lg border border-dashed border-zinc-700 p-2.5">
        <p className="mb-2 text-[8px] uppercase tracking-widest text-zinc-600">Wireframe</p>
        <div className="mb-1.5 h-2 w-3/4 rounded bg-zinc-800" />
        <div className="mb-3 h-1.5 w-1/2 rounded bg-zinc-800" />
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-8 rounded border border-dashed border-zinc-700" />
          ))}
        </div>
      </div>
      {/* Finished UI */}
      <div className="relative rounded-lg border border-line-strong bg-panel p-2.5">
        <ArrowRight className="absolute -left-[18px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-lime" />
        <p className="mb-2 text-[8px] uppercase tracking-widest text-lime/80">Shipped UI</p>
        <p className="text-[10px] font-semibold text-white">Operations overview</p>
        <p className="mb-2 text-[8px] text-zinc-500">Q4 · All branches</p>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            ['₹42.8L', 'Settled', 'text-lime'],
            ['99.4%', 'On-time', 'text-sky-300'],
            ['1,420', 'Orders', 'text-violet-300'],
            ['18', 'Pending', 'text-amber-300'],
          ].map(([v, l, c]) => (
            <div key={l} className="rounded border border-white/[0.06] bg-white/[0.03] px-1.5 py-1">
              <p className={cn('text-[10px] font-semibold', c)}>{v}</p>
              <p className="text-[7.5px] text-zinc-500">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Step 03 — deployment and monitoring. */
export function LaunchVisual() {
  return (
    <div className={frame} aria-hidden>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-lime/10 text-lime">
            <Rocket className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-white">v1.4.0 deployed</p>
            <p className="text-[8px] text-zinc-500">production · 2 min ago</p>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-lime/10 px-2 py-0.5 text-[8px] font-medium text-lime">
          <span className="h-1 w-1 rounded-full bg-lime" /> Healthy
        </span>
      </div>
      <p className="mb-1.5 text-[8px] text-zinc-500">Uptime · last 30 days</p>
      <div className="mb-3 flex gap-[3px]">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className={cn('h-6 flex-1 rounded-[2px]', i === 17 ? 'bg-amber-400/70' : 'bg-lime/70')} />
        ))}
      </div>
      <div className="flex gap-2">
        {[
          { icon: Cloud, t: 'Cloud hosted' },
          { icon: ShieldCheck, t: 'SSL + backups' },
        ].map((b) => (
          <span key={b.t} className="flex items-center gap-1 rounded-md border border-line-strong px-2 py-1 text-[8.5px] text-zinc-400">
            <b.icon className="h-3 w-3 text-zinc-300" /> {b.t}
          </span>
        ))}
      </div>
    </div>
  )
}
