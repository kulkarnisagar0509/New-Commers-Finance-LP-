import { Lock, ScanSearch, UserCheck, KeyRound, FileClock, Scale } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const controls = [
  { icon: Lock, title: 'Data Encryption', desc: 'AES-256 at rest and TLS 1.3 in transit. Isolated tenant environments with strict key rotation.' },
  { icon: ScanSearch, title: 'AML Compliance', desc: 'Automated screening against watchlists and sanctions, with case management for review.' },
  { icon: UserCheck, title: 'KYC Verification', desc: 'Regulated identity, residency, and enrollment verification with liveness and document checks.' },
  { icon: KeyRound, title: 'Secure Authentication', desc: 'Passwordless, MFA, and SSO options with adaptive, risk-based access policies.' },
  { icon: FileClock, title: 'Audit Logs', desc: 'Immutable, time-stamped logs of every read, write, and approval — exportable on demand.' },
  { icon: Scale, title: 'Regulatory Controls', desc: 'Configurable policies mapped to Canadian financial and privacy regulation.' },
]

export default function Security() {
  return (
    <section id="security" className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-navy/80 blur-[120px]" />
      <div className="absolute right-10 top-20 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel dark>Security &amp; Compliance</SectionLabel>
            <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Engineered like enterprise banking software.
            </h2>
            <p className="reveal mt-6 text-lg leading-relaxed text-white/70" data-delay="0.1">
              Trust isn’t a badge we display — it’s the architecture we build on. Security and
              compliance controls are baked into every workflow, every record, every request.
              The same standards your bank relies on, applied to education finance.
            </p>

            <div className="reveal mt-10 flex flex-wrap gap-3" data-delay="0.2">
              {['SOC 2 Type II', 'PIPEDA Aligned', 'PCI-DSS Scope', 'ISO 27001 Mapped'].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-gold/25 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7" data-stagger>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {controls.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  data-stagger-item
                  className="glass-dark flex h-full flex-col rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}