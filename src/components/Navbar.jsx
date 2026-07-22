import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Plane } from 'lucide-react'

const LINKS = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2 text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white">
            <Plane size={16} className="-rotate-45" />
          </span>
          <span className="font-display text-lg font-bold">Tripora</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-navy"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#" className="text-sm font-semibold text-navy hover:text-accent">Sign In</a>
          <a href="#deals" className="btn-primary !px-5 !py-2.5">Sign Up</a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-navy lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-navy/5 bg-white lg:hidden"
        >
          <div className="container-x flex flex-col gap-4 py-5">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-600">
                {l.label}
              </a>
            ))}
            <a href="#deals" onClick={() => setOpen(false)} className="btn-primary w-full">Sign Up</a>
          </div>
        </motion.div>
      )}
    </header>
  )
}
