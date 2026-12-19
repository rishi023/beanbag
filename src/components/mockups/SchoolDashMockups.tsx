import {
  Bell,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Search,
  Users,
  Wallet,
} from 'lucide-react'
import { cn } from '../../lib/utils'

/*
 * Coded, illustrative UI previews of SchoolDash. Numbers are sample data for the
 * mockup only. Swap for real product screenshots any time.
 */

function BrowserChrome({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] shadow-[0_40px_120px_-30px_rgba(99,102,241,0.45)] ring-1 ring-black',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-[220px] items-center justify-center gap-1.5 rounded-md bg-white/[0.05] text-[10px] text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-lime/80" />
          {url}
        </div>
        <div className="w-10" />
      </div>
      {children}
    </div>
  )
}

const attendance = [91, 93, 92, 95, 94, 96, 93, 97, 95, 96, 98, 96]

function AttendanceChart() {
  const w = 300
  const h = 90
  const min = 88
  const max = 100
  const pts = attendance.map((v, i) => [(i / (attendance.length - 1)) * w, h - ((v - min) / (max - min)) * h] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${w},${h} L0,${h} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="sd-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="white" strokeOpacity="0.05" />
      ))}
      <path d={area} fill="url(#sd-area)" />
      <path d={line} fill="none" stroke="#38bdf8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx={pts[10][0]} cy={pts[10][1]} r="3.5" fill="#0d0d11" stroke="#38bdf8" strokeWidth="2" />
    </svg>
  )
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Users, label: 'Students' },
  { icon: CalendarCheck, label: 'Attendance' },
  { icon: ClipboardList, label: 'Exams' },
  { icon: Wallet, label: 'Fees' },
  { icon: MessageSquare, label: 'Messages' },
]

/** Full admin dashboard preview for the homepage hero. */
export function SchoolDashDashboard() {
  return (
    <BrowserChrome url="app.schooldash.in">
      <div className="grid grid-cols-[auto_1fr] text-left">
        <aside className="hidden w-36 border-r border-white/[0.06] bg-black/30 p-3 sm:block">
          <div className="mb-5 flex items-center gap-2 px-1">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-400/20">
              <GraduationCap className="h-3.5 w-3.5 text-sky-300" />
            </div>
            <span className="text-[11px] font-semibold text-white">SchoolDash</span>
          </div>
          {navItems.map((item, i) => (
            <div
              key={item.label}
              className={cn(
                'mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px]',
                i === 0 ? 'bg-white/[0.08] text-white' : 'text-zinc-500',
              )}
            >
              <item.icon className="h-3 w-3" />
              {item.label}
            </div>
          ))}
        </aside>

        <div className="min-w-0 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] text-zinc-500">Good morning, Admin</p>
              <p className="text-sm font-semibold text-white">Today at a glance</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden h-7 items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 text-[10px] text-zinc-500 md:flex">
                <Search className="h-3 w-3" /> Search students…
              </div>
              <div className="relative flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.03]">
                <Bell className="h-3 w-3 text-zinc-400" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-lime" />
              </div>
            </div>
          </div>

          <div className="mb-3 grid grid-cols-3 gap-2">
            {[
              { label: 'Students', value: '1,248', delta: '+32 this term', icon: Users, tone: 'text-sky-300' },
              { label: 'Present today', value: '96.4%', delta: '1,203 / 1,248', icon: CalendarCheck, tone: 'text-lime' },
              { label: 'Fees collected', value: '₹18.6L', delta: '82% of term', icon: CreditCard, tone: 'text-violet-300' },
            ].map((s) => (
              <div key={s.label} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <p className="text-[9px] text-zinc-500">{s.label}</p>
                  <s.icon className={cn('h-3 w-3', s.tone)} />
                </div>
                <p className="text-[15px] font-semibold tracking-tight text-white">{s.value}</p>
                <p className="mt-0.5 truncate text-[8.5px] text-zinc-500">{s.delta}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-2">
            <div className="col-span-3 rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-medium text-white">Attendance trend</p>
                <span className="rounded-full bg-sky-400/10 px-1.5 py-0.5 text-[8px] text-sky-300">12 weeks</span>
              </div>
              <div className="h-20">
                <AttendanceChart />
              </div>
            </div>
            <div className="col-span-2 rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
              <p className="mb-2 text-[10px] font-medium text-white">Recent payments</p>
              {[
                { n: 'Aarav M.', c: 'VI-B', a: '₹12,400' },
                { n: 'Sara K.', c: 'IX-A', a: '₹15,000' },
                { n: 'Kabir S.', c: 'III-C', a: '₹9,800' },
              ].map((p) => (
                <div key={p.n} className="flex items-center justify-between border-t border-white/[0.04] py-1.5 first:border-0">
                  <div className="min-w-0">
                    <p className="truncate text-[9px] text-zinc-200">{p.n}</p>
                    <p className="text-[8px] text-zinc-500">{p.c} · UPI</p>
                  </div>
                  <p className="text-[9px] font-medium text-lime">{p.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  )
}

/** Parent mobile app screen with live notifications. */
export function ParentAppPhone({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'w-[168px] rounded-[28px] border border-white/15 bg-[#0b0b0e] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,0,0,1)]',
        className,
      )}
    >
      <div className="overflow-hidden rounded-[22px] bg-gradient-to-b from-[#15151b] to-[#0e0e12]">
        <div className="flex items-center justify-between px-4 pb-1 pt-2 text-[8px] font-medium text-zinc-300">
          <span>8:02</span>
          <span className="h-3.5 w-14 rounded-full bg-black" />
          <span>5G</span>
        </div>
        <div className="px-3 pb-3 pt-2">
          <p className="text-[8px] text-zinc-500">SchoolDash Parent</p>
          <p className="mb-2.5 text-[11px] font-semibold text-white">Hi, Mrs. Mehta</p>

          <div className="mb-2 rounded-xl border border-lime/20 bg-lime/[0.07] p-2">
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-px h-3 w-3 shrink-0 text-lime" />
              <div>
                <p className="text-[8.5px] font-semibold text-white">Riya marked present</p>
                <p className="text-[7.5px] text-zinc-400">Class VI-B · 8:02 AM</p>
              </div>
            </div>
          </div>

          {[
            { icon: BookOpen, t: 'Homework: Science', s: 'Due tomorrow', c: 'text-sky-300' },
            { icon: Wallet, t: 'Term 2 fee receipt', s: 'Paid via UPI', c: 'text-violet-300' },
            { icon: ClipboardList, t: 'Unit test results', s: 'Maths · 46/50', c: 'text-amber-300' },
          ].map((n) => (
            <div key={n.t} className="mb-1.5 flex items-center gap-2 rounded-lg bg-white/[0.04] p-1.5">
              <div className="flex h-5 w-5 items-center justify-center rounded-md bg-white/[0.06]">
                <n.icon className={cn('h-2.5 w-2.5', n.c)} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[8px] font-medium text-zinc-200">{n.t}</p>
                <p className="text-[7px] text-zinc-500">{n.s}</p>
              </div>
            </div>
          ))}
          <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  )
}

/** Compact live preview for the SchoolDash product card. */
export function SchoolDashMini() {
  return (
    <BrowserChrome url="schooldash.in" className="shadow-[0_30px_80px_-30px_rgba(56,189,248,0.35)]">
      <div className="p-3.5">
        <div className="mb-3 grid grid-cols-3 gap-2">
          {[
            ['Attendance', '96.4%', 'text-lime'],
            ['Fee status', '82%', 'text-sky-300'],
            ['Exams', '3 live', 'text-violet-300'],
          ].map(([l, v, c]) => (
            <div key={l} className="rounded-md border border-white/[0.06] bg-white/[0.025] p-2">
              <p className="text-[8.5px] text-zinc-500">{l}</p>
              <p className={cn('text-xs font-semibold', c)}>{v}</p>
            </div>
          ))}
        </div>
        <div className="rounded-md border border-white/[0.06] bg-white/[0.025] p-2.5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[9px] font-medium text-white">Weekly timetable · VI-B</p>
            <span className="text-[8px] text-zinc-500">Mon–Fri</span>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {['Maths', 'Eng', 'Sci', 'Hindi', 'SST', 'Sci', 'Maths', 'Art', 'Eng', 'PE', 'Eng', 'SST', 'Maths', 'Sci', 'CS'].map(
              (s, i) => (
                <div
                  key={i}
                  className={cn(
                    'rounded px-1 py-1 text-center text-[7.5px]',
                    ['bg-sky-400/15 text-sky-200', 'bg-white/[0.05] text-zinc-400', 'bg-violet-400/15 text-violet-200', 'bg-lime/10 text-lime/90'][
                      (i * 7) % 4
                    ],
                  )}
                >
                  {s}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </BrowserChrome>
  )
}
