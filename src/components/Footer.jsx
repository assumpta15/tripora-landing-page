import { Plane, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Blog'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact Us', 'Terms of Service', 'Privacy Policy'],
  },
  {
    title: 'Resources',
    links: ['Travel Guides', 'Hotel Partners', 'Become an Affiliate'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy pt-16 text-white/70">
      <div className="container-x grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Plane size={16} className="-rotate-45" />
            </span>
            <span className="font-display text-lg font-bold">Tripora</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Your all-in-one platform for flights, hotels, and travel experiences.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-accent"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-display text-sm font-semibold text-white">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="transition-colors hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs sm:flex-row">
        <p>© {new Date().getFullYear()} Tripora. All rights reserved.</p>
        <p>English (US)</p>
      </div>
    </footer>
  )
}
