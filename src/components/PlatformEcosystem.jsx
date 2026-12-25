import { User, Users, ArrowUpRight, Check } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const portals = [
  {
    icon: User,
    tag: 'For Students',
    name: 'Student Portal',
    href: 'https://student.newfi.ca',
    desc: 'A clear, guided journey from application to funded — built for confidence at every step.',
    features: ['Registration & profile', 'Loan applications', 'Document uploads', 'Digital signatures', 'Real-time status tracking'],
    accent: 'from-navy to-navy-deep',
  },
  {
    icon: Users,
    tag: 'For Recruitment Partners',
    name: 'Recruitment Partner Portal',
    href: 'https://partner.newfi.ca',
    desc: 'Manage your student pipeline with compliance, commissions, and visibility in one console.',
    features: ['Student management', 'Compliance & KYC', 'Commission tracking', 'Application tracking', 'Co-branded onboarding'],
    accent: 'from-gold to-[#b8841f]',
  },
]

export default function PlatformEcosystem() {
  return (
    <section id="ecosystem" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Platform Ecosystem</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            One platform. Two purpose-built portals.
          </h2>
          <p className="reveal mt-5 text-lg text-ink-soft" data-delay="0.1">
            Students and partners each get an experience designed for their
            role — all connected to the same secure, single source of truth.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2" data-stagger>
          {portals.map((p) => (
            <div
              key={p.name}
              data-stagger-item
              className={`card-elev relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8`}
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} text-white shadow-lg`}>
                <p.icon className="h-6 w-6" />
              </span>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{p.tag}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.desc}</p>

              <ul className="mt-6 flex flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-ink">
                    <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-navy/8 text-navy">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-navy transition-colors hover:text-gold"
              >
                Explore portal <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}