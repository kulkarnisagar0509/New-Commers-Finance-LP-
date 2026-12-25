export default function SectionLabel({ children, dark = false }) {
  return (
    <div className="reveal inline-flex items-center gap-3">
      <span className="h-px w-8 bg-gold/70" />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.34em] ${
          dark ? 'text-gold-soft' : 'text-gold'
        }`}
      >
        {children}
      </span>
      <span className="h-px w-8 bg-gold/70" />
    </div>
  )
}