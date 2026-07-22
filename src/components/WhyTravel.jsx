import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Headphones, Users2 } from 'lucide-react'

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Best Price Guarantee',
    body: 'We scan thousands of fares and rates daily so you always book at the lowest verified price.',
  },
  {
    icon: Zap,
    title: 'Easy Booking',
    body: 'Book flights, stays, and experiences in minutes with a simple, secure checkout.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    body: 'Our travel specialists are on call around the clock, wherever your trip takes you.',
  },
  {
    icon: Users2,
    title: 'Trusted by Millions',
    body: 'Join a community of happy travelers exploring the world with Tripora every day.',
  },
]

export default function WhyTravel() {
  return (
    <section className="bg-mist/60 py-20">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Why Tripora</span>
          <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">Why Travel With Us</h2>
          <p className="mt-4 text-slate-500">
            We built Tripora because planning a trip across five different apps
            shouldn't be harder than the trip itself. One platform, transparent
            pricing, and a team that actually answers.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-xl2 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <f.icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold text-navy">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
