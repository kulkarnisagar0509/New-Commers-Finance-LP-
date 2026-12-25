import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section id="apply" className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -left-20 top-0 h-[26rem] w-[26rem] rounded-full bg-gold/15 blur-[120px]" />
      <div className="absolute -right-20 bottom-0 h-[26rem] w-[26rem] rounded-full bg-navy/80 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="reveal mx-auto h-px w-16 bg-gold" />
        <h2 className="reveal mt-7 font-display text-4xl font-bold leading-[1.08] sm:text-6xl">
          Ready to build your<br />
          <span className="text-gold-gradient">future in Canada?</span>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-white/70" data-delay="0.1">
          Start your funding application or join the partner ecosystem that’s redefining
          Canadian education finance — secure, transparent, and built for what comes next.
        </p>
        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" data-delay="0.2">
          <a href="https://student.newfi.ca" target="_blank" rel="noopener noreferrer" className="btn-primary group min-h-[56px] w-full justify-center sm:w-auto">
            Apply for Funding
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href="https://partner.newfi.ca" target="_blank" rel="noopener noreferrer" className="btn-ghost group min-h-[56px] w-full justify-center sm:w-auto">
            Become a Partner
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}