import { Suspense, lazy } from 'react'
import { ArrowRight, ShieldCheck, TrendingUp, FileCheck2, Bell } from 'lucide-react'
import { useIsMobile } from '../lib/useMediaQuery.js'

const HeroScene = lazy(() => import('./HeroScene.jsx'))

function FloatingCard({ className, children, style }) {
  return (
    <div
      className={`glass absolute rounded-2xl p-3.5 shadow-[0_24px_60px_-24px_rgba(8,43,103,0.45)] sm:p-4 ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

export default function Hero() {
  const isMobile = useIsMobile()
  return (
    <section id="top" className="relative overflow-hidden bg-navy-deep text-white">
      {/* Ambient background */}
      <div className="absolute inset-0 grid-bg opacity-[0.5]" />
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-navy/60 blur-[120px]" />
      <div className="absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-[120px]" />
      <div className="absolute inset-0 noise opacity-[0.15]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pb-24 pt-32 sm:px-8 sm:pb-28 sm:pt-36 lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-40">
        {/* Copy — centered on mobile, left on desktop */}
        <div className="text-center lg:col-span-6 lg:pr-6 lg:text-left">
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Canadian Education Finance Platform
          </div>

          <h1 className="reveal mt-6 font-display text-[clamp(2.1rem,7vw,2.7rem)] font-bold leading-[1.08] tracking-tight sm:mt-7 sm:text-6xl sm:leading-[1.04] lg:text-[4.2rem]">
            Fund the journey.<br />
            <span className="text-gold-gradient">Build the future.</span>
          </h1>

          <p
            className="reveal mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:ml-0"
            data-delay="0.1"
          >
            Newcomer Finance is the secure digital ecosystem that turns Canadian education
            funding into a single, transparent workflow — connecting students, recruitment
            partners, and administrators through one trusted platform with real-time compliance,
            digital signatures, and end-to-end tracking.
          </p>
        </div>

        {/* Visual: 3D + floating HTML cards — hidden on mobile for a clean centered hero */}
        <div className="relative hidden lg:col-span-6 md:block">
          <div className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[30rem] lg:max-w-[34rem]">
            {/* 3D layer — hidden on mobile for performance (no WebGL mount) */}
            {!isMobile && (
              <div className="absolute inset-0">
                <Suspense fallback={<div className="absolute inset-0 animate-pulse rounded-full bg-navy/30" />}>
                  <HeroScene />
                </Suspense>
              </div>
            )}

            {/* Floating dashboard cards — max 2 on mobile */}
            <FloatingCard
              className="-left-16 top-24 hidden w-52 sm:block"
              style={{ animation: 'floatA 7s ease-in-out infinite' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">Funding Progress</span>
                <TrendingUp className="h-4 w-4 text-gold" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-navy">$48,500</div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-gold-soft to-gold" />
              </div>
              <div className="mt-1.5 text-[11px] text-ink-soft">72% of approved limit</div>
            </FloatingCard>

            <FloatingCard
              className="right-36 -top-4 hidden w-56 sm:block"
              style={{ animation: 'floatB 8s ease-in-out infinite' }}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-success/15 text-success">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-navy">Compliance Verified</div>
                  <div className="text-[11px] text-ink-soft">KYC · AML cleared</div>
                </div>
              </div>
              <div className="mt-3 hidden grid-cols-3 gap-1.5 sm:grid">
                {['Identity', 'Residency', 'Enrollment'].map((t) => (
                  <div key={t} className="rounded-md bg-mist py-1 text-center text-[9px] font-medium text-ink-soft">
                    {t}
                  </div>
                ))}
              </div>
            </FloatingCard>

            <FloatingCard
              className="-right-20 top-24 hidden w-40 sm:block"
              style={{ animation: 'floatC 9s ease-in-out infinite' }}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-navy/10 text-navy">
                  <Bell className="h-4 w-4" />
                </span>
                <div className="text-xs font-semibold text-navy">Application Approved</div>
              </div>
              <div className="mt-2 text-[11px] text-ink-soft">Funds allocated — disbursement in 2 business days.</div>
            </FloatingCard>
          </div>
        </div>

        {/* CTA + trust row — full width below the bars, both on the same horizontal line */}
        <div
          className="reveal flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between lg:-mt-64 lg:col-span-12"
          data-delay="0.2"
        >
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="https://student.newfi.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group min-h-[56px] w-full justify-center sm:w-auto"
            >
              Apply for Funding
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://partner.newfi.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group min-h-[56px] w-full justify-center sm:w-auto"
            >
              Become a Recruitment Partner
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end sm:gap-x-6">
            {[
              { icon: ShieldCheck, label: 'KYC Verified' },
              { icon: FileCheck2, label: 'Digital Signatures' },
              { icon: TrendingUp, label: 'Real-Time Tracking' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-white/70">
                <Icon className="h-4 w-4 flex-none text-gold-soft" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes floatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes floatC { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @media (prefers-reduced-motion: reduce) {
          .glass[style*="float"] { animation: none !important; }
        }
      `}</style>
    </section>
  )
}