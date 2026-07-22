import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const DESTINATIONS = [
  { name: 'Bali, Indonesia', price: '$450', img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80' },
  { name: 'Paris, France', price: '$520', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dubai, UAE', price: '$480', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Santorini, Greece', price: '$610', img: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80' },
]

export default function Destinations() {
  return (
    <section id="destinations" className="container-x py-20">
      <div className="flex items-end justify-between">
        <div>
          <span className="eyebrow">Where to next</span>
          <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">Popular Destinations</h2>
        </div>
        <a href="#" className="hidden items-center gap-1 text-sm font-semibold text-accent sm:flex">
          View all <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {DESTINATIONS.map((d, i) => (
          <motion.a
            href="#"
            key={d.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative block overflow-hidden rounded-xl2 shadow-card"
          >
            <img
              src={d.img}
              alt={d.name}
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-semibold">{d.name}</p>
              <p className="text-xs text-white/80">From {d.price}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
