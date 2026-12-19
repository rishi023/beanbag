import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  CircleDollarSign,
  Cloud,
  Database,
  FileCog,
  FileText,
  Plug,
  Server,
  Smartphone,
  UserCheck,
  Users,
} from 'lucide-react'
import { cn } from '../../lib/utils'

/*
 * Lightweight system diagrams for the Services page. Each pairs with one
 * service block, so the page reads as architecture rather than a wall of text.
 */

const shell =
  'relative overflow-hidden rounded-2xl border border-line bg-panel p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] sm:p-8'

function Node({ icon: Icon, label, sub, accent }: { icon: typeof Users; label: string; sub?: string; accent?: boolean }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-xl border px-3 py-2.5',
        accent ? 'border-lime/30 bg-lime/[0.06]' : 'border-line-strong bg-ink/60',
      )}
    >
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
          accent ? 'bg-lime/15 text-lime' : 'bg-white/[0.05] text-zinc-300',
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-white">{label}</p>
        {sub && <p className="truncate text-[10px] text-zinc-500">{sub}</p>}
      </div>
    </div>
  )
}

export function ErpDiagram() {
  const modules = ['Operations', 'Inventory', 'HR & Payroll', 'Billing', 'Approvals', 'Reports']
  return (
    <div className={shell} aria-hidden>
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="relative">
        <div className="mx-auto mb-5 max-w-[220px]">
          <Node icon={Building2} label="Your company core" sub="Single source of truth" accent />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {modules.map((m, i) => (
            <div
              key={m}
              className={cn(
                'rounded-lg border border-line-strong bg-ink/60 px-2 py-2.5 text-center text-[11px] text-zinc-300',
                i === 3 && 'border-sky-400/30 text-sky-200',
              )}
            >
              {m}
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-line-strong bg-ink/60 p-3">
          <p className="mb-2 text-[10px] uppercase tracking-widest text-zinc-500">Permissions</p>
          {[
            ['Director', 'All modules', 'w-full'],
            ['Finance head', 'Billing · Reports', 'w-2/3'],
            ['Store manager', 'Inventory', 'w-1/3'],
          ].map(([r, a, w]) => (
            <div key={r} className="flex items-center gap-3 py-1">
              <span className="w-24 shrink-0 text-[11px] text-zinc-300">{r}</span>
              <div className="h-1.5 flex-1 rounded-full bg-white/[0.05]">
                <div className={cn('h-full rounded-full bg-gradient-to-r from-lime/70 to-lime/30', w)} />
              </div>
              <span className="hidden w-28 text-right text-[10px] text-zinc-500 sm:block">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SaasDiagram() {
  return (
    <div className={shell} aria-hidden>
      <div className="relative">
        <div className="mb-3 grid grid-cols-3 gap-2">
          {['Tenant A', 'Tenant B', 'Tenant C'].map((t, i) => (
            <div key={t} className="rounded-xl border border-line-strong bg-ink/60 p-2.5 text-center">
              <div
                className={cn(
                  'mx-auto mb-1.5 h-6 w-6 rounded-md',
                  ['bg-sky-400/25', 'bg-violet-400/25', 'bg-amber-400/25'][i],
                )}
              />
              <p className="text-[11px] text-zinc-300">{t}</p>
              <p className="text-[9px] text-zinc-500">{['Pro', 'Starter', 'Pro'][i]} plan</p>
            </div>
          ))}
        </div>
        <div className="mb-3 flex justify-center">
          <ArrowDown className="h-4 w-4 text-zinc-600" />
        </div>
        <div className="mb-3 rounded-xl border border-lime/30 bg-lime/[0.05] p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium text-white">Shared platform</p>
            <span className="text-[10px] text-lime">Isolated data per tenant</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Auth & roles', 'Subscriptions', 'Onboarding'].map((s) => (
              <div key={s} className="rounded-md bg-ink/60 px-2 py-1.5 text-center text-[10px] text-zinc-300">
                {s}
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Node icon={Cloud} label="Cloud deployment" sub="Auto-scaling" />
          <Node icon={CircleDollarSign} label="Billing" sub="Razorpay / UPI" />
        </div>
      </div>
    </div>
  )
}

export function WorkflowDiagram() {
  const steps = [
    { icon: FileText, label: 'Request raised', sub: 'Vendor portal', state: 'done' },
    { icon: FileCog, label: 'Auto-extracted', sub: 'AI document read', state: 'done' },
    { icon: UserCheck, label: 'Manager approval', sub: 'Waiting · 2h', state: 'active' },
    { icon: Check, label: 'Payment queued', sub: 'Accounts', state: 'todo' },
  ]
  return (
    <div className={shell} aria-hidden>
      <div className="relative grid gap-5 sm:grid-cols-[1fr_auto]">
        <ol className="relative space-y-2.5">
          <span className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-lime/60 via-lime/30 to-line-strong" />
          {steps.map((s) => (
            <li key={s.label} className="relative flex items-center gap-3">
              <div
                className={cn(
                  'z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border',
                  s.state === 'done' && 'border-lime/40 bg-lime/15 text-lime',
                  s.state === 'active' && 'border-amber-300/40 bg-amber-300/10 text-amber-200 shadow-[0_0_20px_rgba(252,211,77,0.25)]',
                  s.state === 'todo' && 'border-line-strong bg-ink text-zinc-500',
                )}
              >
                <s.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 rounded-lg border border-line-strong bg-ink/60 px-3 py-2">
                <p className="text-xs font-medium text-white">{s.label}</p>
                <p className="text-[10px] text-zinc-500">{s.sub}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto w-[120px] self-center rounded-[22px] border border-white/15 bg-ink p-1.5 sm:mx-0">
          <div className="rounded-[17px] bg-panel-2 p-2.5">
            <Smartphone className="mb-2 h-3.5 w-3.5 text-zinc-500" />
            <p className="text-[9px] font-semibold text-white">Approve PO #2381?</p>
            <p className="mb-2 text-[8px] text-zinc-500">₹48,500 · Shree Traders</p>
            <div className="grid grid-cols-2 gap-1">
              <span className="rounded bg-lime py-1 text-center text-[8px] font-semibold text-ink">Approve</span>
              <span className="rounded bg-white/10 py-1 text-center text-[8px] text-zinc-300">Hold</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ModernizationDiagram() {
  return (
    <div className={shell} aria-hidden>
      <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="space-y-2">
          <p className="mb-1 text-[10px] uppercase tracking-widest text-zinc-500">Before</p>
          {['Legacy desktop app', 'Spreadsheets', 'Manual exports'].map((t) => (
            <div key={t} className="rounded-lg border border-dashed border-zinc-700 px-3 py-2.5 text-[11px] text-zinc-500 line-through decoration-zinc-600">
              {t}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-lime/40 bg-lime/10 text-lime">
            <ArrowRight className="h-4 w-4" />
          </div>
          <span className="text-[9px] text-zinc-500">migrate</span>
        </div>
        <div className="space-y-2">
          <p className="mb-1 text-[10px] uppercase tracking-widest text-lime/80">After</p>
          <Node icon={Server} label="Cloud platform" accent />
          <Node icon={Database} label="Clean database" />
          <Node icon={Plug} label="Integrations" />
        </div>
      </div>
      <div className="relative mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
        {['Tally / accounting', 'Payment gateways', 'WhatsApp & SMS', 'Third-party APIs'].map((t) => (
          <span key={t} className="rounded-full border border-line-strong bg-ink/60 px-2.5 py-1 text-[10px] text-zinc-400">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
