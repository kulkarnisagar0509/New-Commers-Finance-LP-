import { useState } from 'react'
import {
  User, Users, TrendingUp, Clock, CheckCircle2, ArrowUpRight,
} from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const tabs = [
  { id: 'student', label: 'Student Dashboard', icon: User },
  { id: 'partner', label: 'Partner Dashboard', icon: Users },
]

function Sparkline({ color = '#C9962D' }) {
  return (
    <svg viewBox="0 0 120 40" className="h-10 w-full" preserveAspectRatio="none">
      <polyline
        points="0,32 15,28 30,30 45,18 60,22 75,10 90,14 105,6 120,4"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="0,32 15,28 30,30 45,18 60,22 75,10 90,14 105,6 120,4 120,40 0,40"
        fill={color}
        opacity="0.12"
      />
    </svg>
  )
}

function Bar({ h, active }) {
  return <div className={`w-3 rounded-t ${active ? 'bg-gold' : 'bg-navy/15'}`} style={{ height: h }} />
}

function StudentDash() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="col-span-2 min-w-0 overflow-hidden rounded-xl bg-mist p-5 text-center sm:col-span-2 sm:text-left">
        <div className="flex items-center justify-center gap-2 sm:justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Funding Progress</span>
          <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-semibold text-success">Approved</span>
        </div>
        <div className="mt-2 flex items-end justify-center gap-2 sm:justify-start">
          <span className="font-display text-3xl font-bold text-navy">$48,500</span>
          <span className="mb-1 text-xs text-ink-soft">of $67,000 limit</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-gold-soft to-gold" />
        </div>
        <div className="mt-5 flex h-[84px] items-end justify-center gap-2 sm:justify-start">
          {[24, 38, 30, 52, 46, 64, 58, 78].map((h, i) => (
            <Bar key={i} h={h} active={i >= 5} />
          ))}
        </div>
      </div>
      <div className="hidden min-w-0 flex-col overflow-hidden rounded-xl bg-navy p-5 text-white sm:flex">
        <span className="text-xs font-semibold uppercase tracking-wider text-gold-soft">Next step</span>
        <div className="mt-3 font-display text-lg font-bold leading-snug">Sign disbursement agreement</div>
        <p className="mt-2 text-xs text-white/60">Available now · valid 7 days</p>
        <button className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full bg-gold px-3 py-1.5 text-xs font-semibold text-navy-deep">
          Sign now <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="col-span-3 min-w-0 overflow-hidden rounded-xl border border-line bg-white p-5 text-center sm:col-span-3 sm:text-left">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Application timeline</span>
        <div className="mt-4 flex">
          {[
            { l: 'Submitted', s: 'done' },
            { l: 'KYC', s: 'done' },
            { l: 'Review', s: 'done' },
            { l: 'Approved', s: 'done' },
            { l: 'Funded', s: 'current' },
          ].map((t, i, arr) => (
            <div key={t.l} className="flex min-w-0 flex-1 flex-col items-center">
              <div className="relative flex h-7 w-full items-center justify-center">
                {/* connector to next circle */}
                {i < arr.length - 1 && (
                  <div
                    className={`absolute left-1/2 right-0 top-1/2 h-0.5 -translate-y-1/2 ${
                      t.s === 'done' ? 'bg-success' : 'bg-line'
                    }`}
                  />
                )}
                {/* connector from previous circle */}
                {i > 0 && (
                  <div
                    className={`absolute right-1/2 left-0 top-1/2 h-0.5 -translate-y-1/2 ${
                      arr[i - 1].s === 'done' ? 'bg-success' : 'bg-line'
                    }`}
                  />
                )}
                <span
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full ${
                    t.s === 'done' ? 'bg-success text-white' : 'bg-gold text-navy-deep'
                  }`}
                >
                  {t.s === 'done' ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                </span>
              </div>
              <span className="mt-2 text-[10px] font-medium text-ink-soft">{t.l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PartnerDash() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl bg-mist p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Active students</span>
        <div className="mt-2 font-display text-3xl font-bold text-navy">
          <span data-count={128} data-suffix="">0</span>
        </div>
        <div className="mt-2"><Sparkline /></div>
      </div>
      <div className="rounded-xl bg-mist p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Commissions (YTD)</span>
        <div className="mt-2 font-display text-3xl font-bold text-navy">$94.2K</div>
        <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-success">
          <TrendingUp className="h-3.5 w-3.5" /> +18.4% vs last quarter
        </div>
      </div>
      <div className="rounded-xl bg-navy p-5 text-white">
        <span className="text-xs font-semibold uppercase tracking-wider text-gold-soft">Compliance rate</span>
        <div className="mt-2 font-display text-3xl font-bold">99.2%</div>
        <p className="mt-2 text-xs text-white/60">All active pipelines KYC-clear</p>
      </div>
      <div className="col-span-3 rounded-xl border border-line bg-white p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Recent applications</span>
          <span className="text-xs font-medium text-gold">View all</span>
        </div>
        <div className="mt-4 space-y-2.5">
          {[
            { n: 'Aarav S.', p: 'Maple Ridge Univ.', s: 'Approved', c: 'text-success' },
            { n: 'Lucia M.', p: 'Lakeshore College', s: 'In review', c: 'text-gold' },
            { n: 'Daniel O.', p: 'Cedarleaf Inst.', s: 'KYC pending', c: 'text-ink-soft' },
          ].map((r) => (
            <div key={r.n} className="flex items-center justify-between rounded-lg bg-mist px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy/10 text-xs font-bold text-navy">
                  {r.n.split(' ').map((x) => x[0]).join('')}
                </span>
                <div>
                  <div className="text-sm font-semibold text-navy">{r.n}</div>
                  <div className="text-[11px] text-ink-soft">{r.p}</div>
                </div>
              </div>
              <span className={`text-xs font-semibold ${r.c}`}>{r.s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DashboardShowcase() {
  const [active, setActive] = useState('student')
  return (
    <section id="dashboards" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Inside the Platform</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            Dashboards that make status obvious.
          </h2>
          <p className="reveal mt-5 text-lg text-ink-soft" data-delay="0.1">
            Real previews of what students and partners actually see —
            application status, funding progress, verification, and reporting at a glance.
          </p>
        </div>

        <div className="reveal mt-12 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active === t.id
                  ? 'bg-navy text-white shadow-lg shadow-navy/25'
                  : 'bg-white text-ink-soft hover:text-navy'
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="reveal mt-10">
          <div className="card-elev mx-auto max-w-5xl overflow-hidden rounded-3xl">
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-line bg-white px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs font-medium text-ink-soft">app.newcomerfinance.ca / {active}</span>
            </div>
            <div className="bg-white p-5 sm:p-7">
              {active === 'student' && <StudentDash />}
              {active === 'partner' && <PartnerDash />}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}