import { motion } from 'framer-motion'

const DEALS = [
  { name: 'Maldives', discount: 'Up to 30% off', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Switzerland', discount: 'Up to 25% off', img: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=800&q=80' },
  { name: 'Thailand', discount: 'Up to 20% off', img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80' },
]

export default function Deals() {
  return (
    <section id="deals" className="bg-navy py-20">
      <div className="container-x">
        <div className="text-center">
          <span className="eyebrow bg-white/10 text-accent-light !text-white">Limited time</span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Exclusive Deals Just For You</h2>
          <p className="mt-3 text-sm text-white/60">Save more on top destinations, booked directly through Tripora.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {DEALS.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="overflow-hidden rounded-xl2 bg-navy-soft"
            >
              <img src={d.img} alt={d.name} className="h-44 w-full object-cover" />
              <div className="flex items-center justify-between p-5">
                <div>
                  <p className="font-display font-semibold text-white">{d.name}</p>
                  <p className="text-xs text-accent-light">{d.discount}</p>
                </div>
                <button className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
