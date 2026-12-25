import { GraduationCap, Building2, Clock, ShieldCheck, MapPin, Sparkles, HeartHandshake } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const stats = [
  { value: 12, suffix: 'K+', label: 'Students funded', icon: GraduationCap },
  { value: 340, suffix: '+', label: 'Partner institutions', icon: Building2 },
  { value: 48, suffix: 'h', label: 'Avg. decision time', icon: Clock },
  { value: 99.2, suffix: '%', decimals: 1, label: 'Compliance pass rate', icon: ShieldCheck },
]

const pillars = [
  { icon: GraduationCap, title: 'Student empowerment first', desc: 'Every workflow is designed around the student’s moment — clear status, no hidden steps, dignity built into the interface.' },
  { icon: MapPin, title: 'Built for Canadian pathways', desc: 'From study permits to enrollment letters, we model the real Canadian education journey — not a generic loan flow.' },
  { icon: HeartHandshake, title: 'Accessible by design', desc: 'Funding should meet ambition, not gatekeep it. We remove friction for newcomers building a life in Canada.' },
  { icon: Sparkles, title: 'Digital, end to end', desc: 'Paperless applications, e-signatures, and live tracking replace weeks of back-and-forth with a single source of truth.' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Our Mission</SectionLabel>
            <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
              We exist so a new beginning in Canada never stalls at a finance counter.
            </h2>
            <p className="reveal mt-6 text-lg leading-relaxed text-ink-soft" data-delay="0.1">
              Newcomer Finance was started by people who lived the paperwork. We built the
              platform we wished existed — one that treats education funding as an enabler of
              ambition, not an obstacle course. Students get clarity. Partners get control.
              Administrators get confidence. One system, built for trust.
            </p>
          </div>

          <div className="lg:col-span-7" data-stagger>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div key={title} data-stagger-item className="card-elev rounded-2xl p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats — full-width horizontal row beneath the pillars */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4" data-stagger>
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                data-stagger-item
                className="card-elev group relative overflow-hidden rounded-2xl p-6"
              >
                <span className="absolute inset-x-6 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    {s.label}
                  </span>
                  <Icon className="h-4 w-4 flex-none text-gold/70" />
                </div>
                <div className="mt-5 flex items-baseline gap-0.5 tabular-nums">
                  <span
                    className="font-display text-4xl font-extrabold leading-none text-navy"
                    data-count={s.value}
                    data-suffix=""
                    data-decimals={s.decimals || 0}
                  >
                    0
                  </span>
                  <span className="font-display text-lg font-bold leading-none text-gold">
                    {s.suffix}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}