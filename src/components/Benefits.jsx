import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const PERKS = [
  'Exclusive member discounts',
  'Early access to deals',
  'Earn points on every booking',
  'Special travel recommendations',
]

const AIRLINES = ['Emirates', 'Qatar Airways', 'Delta', 'Lufthansa', 'British Airways']

export default function Benefits() {
  return (
    <>
      <section className="container-x py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 overflow-hidden rounded-xl2 bg-navy shadow-lift lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-10 lg:p-14">
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Unlock More Benefits</h3>
            <ul className="mt-6 space-y-3">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/20 text-accent-light">
                    <Check size={12} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <a href="#" className="btn-primary mt-8 w-fit">Sign Up for Free</a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=80"
            alt="Traveler enjoying a mountain view from a window seat"
            className="h-64 w-full object-cover lg:h-full"
          />
        </motion.div>
      </section>

      <section className="container-x pb-20 text-center">
        <span className="eyebrow">Flying with the best</span>
        <h3 className="mt-4 text-2xl font-bold text-navy">Top Airlines</h3>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-400">
          {AIRLINES.map((a) => (
            <span key={a} className="font-display text-lg font-semibold tracking-tight opacity-70 transition-opacity hover:opacity-100">
              {a}
            </span>
          ))}
        </div>
      </section>
    </>
  )
}
