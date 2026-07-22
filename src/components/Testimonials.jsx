import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const REVIEWS = [
  {
    name: 'John D.',
    location: 'New York, USA',
    img: 'https://i.pravatar.cc/100?img=15',
    quote: 'Tripora made our vacation planning so easy. Best prices and amazing customer service.',
  },
  {
    name: 'Sarah M.',
    location: 'London, UK',
    img: 'https://i.pravatar.cc/100?img=48',
    quote: 'I found the perfect hotel at a great price. The booking process was smooth and fast.',
  },
  {
    name: 'Michael T.',
    location: 'Sydney, Australia',
    img: 'https://i.pravatar.cc/100?img=52',
    quote: 'Highly recommend Tripora for anyone who loves to travel. Absolutely fantastic!',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="container-x py-20">
      <div className="flex items-end justify-between">
        <div>
          <span className="eyebrow">Real trips, real words</span>
          <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">What Our Customers Say</h2>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-xl2 bg-white p-6 shadow-card"
          >
            <div className="flex items-center gap-3">
              <img src={r.img} alt={r.name} className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-navy">{r.name}</p>
                <p className="text-xs text-slate-400">{r.location}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">&ldquo;{r.quote}&rdquo;</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
