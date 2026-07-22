import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Plane, Star, Calendar, Users, Search } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.1 },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-24 lg:pt-12 lg:pb-32">
      <div className="pointer-events-none absolute -top-24 -right-32 h-96 w-96 rounded-full bg-accent-soft blur-3xl" />
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <motion.span variants={fadeUp} initial="hidden" animate="show" custom={0} className="eyebrow">
            <Plane size={14} className="-rotate-45" /> Explore the world with ease
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-4xl font-bold leading-[1.1] text-navy sm:text-5xl lg:text-[3.4rem]"
          >
            Your Journey,<br /> Our Priority.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-md text-base leading-relaxed text-slate-500"
          >
            Book flights, hotels, and experiences in one place. Compare real-time
            prices, lock in the best deal, and land with your whole trip already
            planned.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#search" className="btn-primary">
              Explore Now <ArrowRight size={16} />
            </a>
            <a href="#how-it-works" className="text-sm font-semibold text-navy underline-offset-4 hover:underline">
              Learn More
            </a>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-10 flex items-center gap-6 text-sm text-slate-500">
            <div className="flex -space-x-3">
              {[12, 32, 47, 61].map((n) => (
                <img
                  key={n}
                  src={`https://i.pravatar.cc/64?img=${n}`}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p><span className="font-semibold text-navy">40,000+</span> trips booked this year</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-xl2 shadow-lift">
            <img
              src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80"
              alt="Overwater bungalows in Bali surrounded by turquoise water"
              className="h-[420px] w-full object-cover lg:h-[520px]"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-8 -left-6 w-64 rounded-2xl bg-white p-4 shadow-lift sm:-left-10"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
              <span className="ml-1 text-xs font-medium text-slate-500">4.8 (320 reviews)</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-navy">
              <MapPin size={14} className="text-accent" /> Bali, Indonesia
            </div>
            <p className="mt-1 text-xs text-slate-500">
              From <span className="font-bold text-navy">$450</span> / person
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        id="search"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container-x mt-16"
      >
        <div className="rounded-2xl bg-white p-3 shadow-lift sm:p-5">
          <div className="grid grid-cols-2 gap-3 border-b border-navy/5 pb-3 sm:flex sm:gap-6">
            {['Flights', 'Hotels', 'Experiences'].map((t, i) => (
              <button
                key={t}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  i === 0 ? 'bg-navy text-white' : 'text-slate-500 hover:bg-mist'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
            <Field label="From" placeholder="Where from?" icon={<Plane size={15} className="-rotate-45" />} />
            <Field label="To" placeholder="Where to?" icon={<MapPin size={15} />} />
            <Field label="Check in — Check out" placeholder="Add dates" icon={<Calendar size={15} />} />
            <Field label="Travelers" placeholder="2 Travelers" icon={<Users size={15} />} />
            <button className="btn-primary h-[52px] w-full">
              <Search size={16} /> Search
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Field({ label, placeholder, icon }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-500">{label}</span>
      <span className="flex items-center gap-2 rounded-xl border border-navy/10 px-3 py-3 text-sm text-slate-400 transition-colors focus-within:border-accent">
        <span className="text-accent">{icon}</span>
        {placeholder}
      </span>
    </label>
  )
}
