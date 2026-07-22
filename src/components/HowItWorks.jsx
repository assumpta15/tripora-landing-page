import { motion } from 'framer-motion'
import { Search, FileCheck2, PartyPopper } from 'lucide-react'
import FlightPath from './FlightPath'

const STEPS = [
  {
    icon: Search,
    title: 'Search',
    body: 'Tell us where and when — we compare flights, hotels, and experiences that fit your plans.',
  },
  {
    icon: FileCheck2,
    title: 'Book',
    body: 'Choose your option and lock it in securely in just a few clicks, no hidden fees.',
  },
  {
    icon: PartyPopper,
    title: 'Enjoy',
    body: 'Travel with confidence and everything, from tickets to check-in, ready when you land.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container-x py-20">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow">The route</span>
        <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">How It Works</h2>
      </div>

      <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
        <FlightPath />
        {STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="relative flex flex-col items-center text-center"
          >
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
              <s.icon size={26} />
              <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
                {i + 1}
              </span>
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-navy">{s.title}</h3>
            <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-500">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
