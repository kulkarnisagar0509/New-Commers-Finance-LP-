import {
  Banknote, ShieldCheck, PenLine, ClipboardList, Bell, LineChart, FileBarChart, FolderLock,
} from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const features = [
  { icon: Banknote, title: 'Loan Processing', desc: 'Configurable loan products with automated eligibility, calculations, and decisioning.' },
  { icon: ShieldCheck, title: 'Compliance Verification', desc: 'KYC, AML, and institutional checks orchestrated and logged at every stage.' },
  { icon: PenLine, title: 'Digital Signatures', desc: 'Legally binding e-signatures with identity-bound, tamper-evident proof.' },
  { icon: ClipboardList, title: 'Audit Trails', desc: 'Immutable, time-stamped records of every action across the entire platform.' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Context-aware alerts that keep every party in sync without the noise.' },
  { icon: LineChart, title: 'Fund Tracking', desc: 'Live allocation and disbursement visibility from approval to settled funds.' },
  { icon: FileBarChart, title: 'Reporting & Analytics', desc: 'Real-time dashboards and exportable reports for operations and regulators.' },
  { icon: FolderLock, title: 'Document Management', desc: 'Secure, structured storage with versioning, access control, and retention.' },
]

export default function Features() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Capabilities</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            Everything the lifecycle requires, in one system.
          </h2>
          <p className="reveal mt-5 text-lg text-ink-soft" data-delay="0.1">
            Eight core capabilities replace the patchwork of tools, email threads, and
            spreadsheets that slow education finance down.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              data-stagger-item
              className="group relative flex h-full flex-col gap-4 bg-white p-6 transition-colors duration-500 hover:bg-navy sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-all duration-500 group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-navy transition-colors duration-500 group-hover:text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/70">
                {desc}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}