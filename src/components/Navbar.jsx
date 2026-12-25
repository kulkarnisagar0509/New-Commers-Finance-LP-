import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  { label: 'Platform', href: '#ecosystem' },
  { label: 'How It Works', href: '#how' },
  { label: 'Security', href: '#security' },
  { label: 'Dashboards', href: '#dashboards' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-3'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${
            scrolled
              ? 'glass shadow-[0_10px_40px_-18px_rgba(8,43,103,0.35)]'
              : 'bg-transparent'
          }`}
        >
          <Logo light={!scrolled} height={48} />

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  scrolled ? 'text-ink hover:text-navy' : 'text-white/85 hover:text-white'
                }`}
              >
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <button
              className={`ml-2 inline-flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                scrolled ? 'text-ink hover:text-navy' : 'text-white/85 hover:text-white'
              }`}
            >
              Resources
            </button>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="https://student.newfi.ca" target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 !px-5 text-sm">
              Sign in as student
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden ${
              scrolled ? 'text-navy' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-mist p-7 shadow-2xl transition-transform duration-500 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo height={44} />
            <button onClick={() => setOpen(false)} className="text-navy" aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-lg font-medium text-ink hover:bg-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a href="https://student.newfi.ca" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary justify-center">
              Student Portal
            </a>
            <a href="https://partner.newfi.ca" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-navy justify-center">
              Partner Portal
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}