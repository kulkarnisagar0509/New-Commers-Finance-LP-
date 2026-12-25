import { Quote, Star } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

const items = [
  {
    quote:
      'I tracked my loan from application to funded in real time. No guessing, no lost emails — I knew exactly what was happening and when. It made arriving in Canada feel possible.',
    name: 'Aarav Sharma',
    role: 'Graduate Student · Toronto',
    initials: 'AS',
    tag: 'Student',
  },
  {
    quote:
      'Newcomer Finance collapsed three tools into one. My team manages 200+ students with built-in compliance and commission tracking. Our processing time dropped by 70%.',
    name: 'Elena Petrova',
    role: 'Recruitment Partner · Vancouver',
    initials: 'EP',
    tag: 'Partner',
  },
  {
    quote:
      'The audit trail alone is worth it. When regulators ask for documentation, we export it in minutes instead of reconstructing it from inboxes. It’s enterprise-grade.',
    name: 'Marcus Bennett',
    role: 'Education Consultant · Calgary',
    initials: 'MB',
    tag: 'Consultant',
  },
]

export default function Testimonials() {
  return (
    <section className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Voices from the Ecosystem</SectionLabel>
          <h2 className="reveal mt-6 font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
            Trusted by the people who rely on it most.
          </h2>
        </div>

        <div
          className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
          data-stagger
        >
          {items.map((t) => (
            <figure
              key={t.name}
              data-stagger-item
              className="card-elev flex w-[85%] flex-none snap-center flex-col rounded-3xl p-7 sm:w-[60%] sm:p-8 lg:w-full"
            >
              <Quote className="h-8 w-8 text-gold/40" />
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold-soft">
                  {t.initials}
                </span>
                <div>
                  <div className="font-semibold text-navy">{t.name}</div>
                  <div className="text-xs text-ink-soft">{t.role}</div>
                </div>
                <span className="ml-auto rounded-full bg-navy/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy">
                  {t.tag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}