import { UserPlus, FileText, ShieldCheck, BadgeCheck } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const steps = [
  {
    n: '01',
    icon: UserPlus,
    title: 'Register',
    desc: 'Create your secure profile in minutes. Students, partners, and admins each enter through a tailored onboarding flow with identity verification built in.',
  },
  {
    n: '02',
    icon: FileText,
    title: 'Submit Application',
    desc: 'Complete a guided loan application with smart document uploads, pre-fill, and validation that catches errors before they cost you a round-trip.',
  },
  {
    n: '03',
    icon: ShieldCheck,
    title: 'Verification & Compliance',
    desc: 'KYC, AML, and institutional checks run in parallel — automatically. Every step is logged to a tamper-evident audit trail you can inspect at any time.',
  },
  {
    n: '04',
    icon: BadgeCheck,
    title: 'Approval & Funding',
    desc: 'Approved applications move to digital signatures and fund allocation with live disbursement tracking. From decision to funded, in days — not weeks.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel dark>How It Works</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
            From application to funded — <span className="text-gold-gradient">a single, transparent path.</span>
          </h2>
        </div>

        <div className="relative mt-16 sm:mt-20" data-timeline-scope>
          {/* horizontal progress line — desktop only */}
          <div className="absolute left-0 right-0 top-[2.75rem] hidden h-px bg-white/10 lg:block">
            <div data-timeline className="h-full w-full bg-gradient-to-r from-gold-soft via-gold to-gold-soft" />
          </div>

          {/* Desktop / tablet grid — icon on top, text below (2-col tablet, 4-col desktop) */}
          <div className="hidden grid-cols-1 gap-10 sm:grid sm:grid-cols-2 sm:gap-12 lg:grid-cols-4" data-stagger>
            {steps.map(({ n, icon: Icon, title, desc }) => (
              <div key={n} data-stagger-item className="relative">
                <div className="relative z-10 flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-2xl bg-navy ring-1 ring-gold/30 shadow-[0_20px_50px_-20px_rgba(201,150,45,0.5)]">
                  <Icon className="h-7 w-7 text-gold-soft" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-deep">
                    {n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{desc}</p>
              </div>
            ))}
          </div>

          {/* Mobile vertical timeline — icon on the rail, content to the right */}
          <div className="space-y-8 sm:hidden" data-stagger>
            {steps.map(({ n, icon: Icon, title, desc }, i) => {
              const isLast = i === steps.length - 1
              return (
                <div key={n} data-stagger-item className="relative flex items-start gap-5">
                  {isLast ? (
                    <span aria-hidden className="absolute left-[2.75rem] top-0 h-[2.75rem] w-px bg-white/10" />
                  ) : (
                    <span
                      aria-hidden
                      className={`absolute bottom-[-2rem] left-[2.75rem] w-px bg-white/10 ${i === 0 ? 'top-[2.75rem]' : 'top-0'}`}
                    />
                  )}
                  <div className="relative z-10 flex h-[5.5rem] w-[5.5rem] flex-none items-center justify-center rounded-2xl bg-navy ring-1 ring-gold/30 shadow-[0_20px_50px_-20px_rgba(201,150,45,0.5)]">
                    <Icon className="h-7 w-7 text-gold-soft" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-deep">
                      {n}
                    </span>
                  </div>
                  <div className="min-w-0 pt-1">
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}