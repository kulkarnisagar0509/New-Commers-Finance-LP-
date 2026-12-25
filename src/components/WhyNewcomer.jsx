import { Check, X } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const rows = [
  { label: 'Processing speed', us: 'Days, not weeks', them: 'Weeks to months' },
  { label: 'Transparency', us: 'Real-time status at every step', them: 'Opaque, email-driven updates' },
  { label: 'Operations', us: 'Fully digital, paperless', them: 'Paper forms & manual re-entry' },
  { label: 'Compliance', us: 'Automated KYC/AML in-workflow', them: 'Bolted-on, batch checks' },
  { label: 'Infrastructure', us: 'Scalable, multi-tenant SaaS', them: 'Point tools & spreadsheets' },
  { label: 'Auditability', us: 'Immutable trail, exportable', them: 'Reconstructed on request' },
]

export default function WhyNewcomer() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Why Newcomer Finance</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            A different standard for education finance.
          </h2>
        </div>

        <div className="reveal mt-14 overflow-hidden rounded-3xl border border-line">
          <div className="hidden grid-cols-3 bg-navy text-sm font-semibold text-white sm:grid">
            <div className="px-5 py-5 sm:px-7">Capability</div>
            <div className="border-l border-white/10 px-5 py-5 text-center text-gold-soft sm:px-7">
              Newcomer Finance
            </div>
            <div className="border-l border-white/10 px-5 py-5 text-center text-white/55 sm:px-7">
              Traditional process
            </div>
          </div>
          <div data-stagger>
            {rows.map((r, i) => (
              <div
                key={r.label}
                data-stagger-item
                className={`grid grid-cols-1 text-sm sm:grid-cols-3 ${i % 2 ? 'bg-mist/60' : 'bg-white'}`}
              >
                <div className="border-b border-line bg-navy/[0.03] px-5 py-4 font-medium text-ink sm:border-b-0 sm:bg-transparent sm:px-7 sm:py-5">
                  {r.label}
                </div>
                <div className="border-b border-line px-5 py-4 sm:border-b-0 sm:border-l sm:border-line sm:px-7 sm:py-5">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gold-soft sm:hidden">
                    Newcomer Finance
                  </div>
                  <div className="flex items-center gap-2.5 text-navy">
                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="font-medium">{r.us}</span>
                  </div>
                </div>
                <div className="px-5 py-4 sm:border-l sm:border-line sm:px-7 sm:py-5">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink-soft sm:hidden">
                    Traditional process
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-soft">
                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ink/5 text-ink-soft">
                      <X className="h-3 w-3" />
                    </span>
                    <span>{r.them}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}