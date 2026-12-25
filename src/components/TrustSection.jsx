import { ShieldCheck, PenLine, ServerCog, Activity, BadgeCheck } from 'lucide-react'

const pillars = [
  { icon: ShieldCheck, title: 'KYC Verified', desc: 'Identity, residency, and enrollment validated against regulated providers.' },
  { icon: PenLine, title: 'Digital Signatures', desc: 'Court-grade e-signatures with tamper-evident audit trails.' },
  { icon: ServerCog, title: 'Secure Infrastructure', desc: 'Encrypted-at-rest, isolated environments built to enterprise standards.' },
  { icon: Activity, title: 'Real-Time Tracking', desc: 'Every application, document, and disbursement visible as it happens.' },
  { icon: BadgeCheck, title: 'Compliance Driven', desc: 'AML and regulatory controls engineered into every workflow.' },
]

const partners = [
  'Maple Ridge University', 'Northstar Admissions', 'Crown Compliance', 'Vantage Edu Partners',
  'Lakeshore College', 'Pinnacle Recruitment', 'Harbor Financial', 'Cedarleaf Institute',
]

export default function TrustSection() {
  return (
    <section className="relative z-10 -mt-12 bg-mist">
      {/* Partner marquee */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="reveal pt-10 text-center text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
          Trusted across Canada’s education &amp; partner ecosystem
        </p>
        <div className="reveal relative mt-7 overflow-hidden" data-delay="0.1">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mist to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mist to-transparent" />
          <div className="marquee-track flex w-max gap-12">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-xl font-semibold text-navy/35"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Trust architecture pillars */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:grid-cols-5" data-stagger>
          {pillars.map(({ icon: Icon, title, desc }, i) => {
            const isLast = i === pillars.length - 1
            return (
              <div
                key={title}
                data-stagger-item
                className={`group flex h-full flex-col gap-3 bg-white p-5 transition-colors duration-500 hover:bg-navy sm:p-6 ${
                  isLast ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/8 text-navy transition-colors duration-500 group-hover:bg-gold/20 group-hover:text-gold-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy transition-colors duration-500 group-hover:text-white">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/70">
                  {desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}