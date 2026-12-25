import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react'
import Logo from './Logo.jsx'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About' },
      { label: 'Our Mission' },
      { label: 'Careers' },
      { label: 'Press' },
      { label: 'Contact' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Student Portal', href: 'https://student.newfi.ca' },
      { label: 'Partner Portal', href: 'https://partner.newfi.ca' },
      { label: 'Compliance' },
      { label: 'API & Integrations' },
    ],
  },
  {
    title: 'Compliance',
    links: [
      { label: 'Security' },
      { label: 'Privacy Policy' },
      { label: 'Terms of Service' },
      { label: 'AML Policy' },
      { label: 'Accessibility' },
    ],
  },
]

const socials = [Linkedin, Twitter, Instagram, Facebook]

export default function Footer() {
  return (
    <footer className="relative bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light height={56} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              The secure digital ecosystem for Canadian education finance — connecting
              students, recruitment partners, and administrators through one trusted platform.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/70">
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-gold-soft" /> hello@newcomerfinance.ca</div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-gold-soft" /> +1 (416) 555-0140</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gold-soft" /> Toronto · Vancouver · Montréal</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">{c.title}</h4>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href || '#'}
                        target={l.href ? '_blank' : undefined}
                        rel={l.href ? 'noopener noreferrer' : undefined}
                        className="text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">Follow</h4>
            <div className="mt-5 flex gap-2.5">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/70 transition-all duration-300 hover:bg-gold hover:text-navy-deep"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-gold/20 bg-gold/5 p-4">
              <p className="text-sm font-semibold text-white">Newsletter</p>
              <p className="mt-1 text-xs text-white/55">Product &amp; compliance updates, monthly.</p>
              <a href="#" className="mt-3 inline-flex text-xs font-semibold text-gold-soft">Subscribe →</a>
            </div>
          </div>
        </div>

        <div className="mt-14 gold-rule" />
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Newcomer Finance. All rights reserved.</p>
          <p className="font-display text-sm font-semibold tracking-wide text-gold-soft">New Beginnings. Better Futures.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}