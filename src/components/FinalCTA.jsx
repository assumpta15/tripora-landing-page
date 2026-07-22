import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="container-x pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-xl2 shadow-lift"
      >
        <img
          src="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1600&q=80"
          alt="Traveler with a backpack looking out over a mountain lake"
          className="h-80 w-full object-cover sm:h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-start justify-center px-8 sm:px-16">
          <h2 className="max-w-md text-2xl font-bold text-white sm:text-3xl">Ready to Start Your Journey?</h2>
          <p className="mt-3 max-w-sm text-sm text-white/75">
            Join millions of travelers and explore the world with the best deals.
          </p>
          <a href="#search" className="btn-primary mt-7">
            Get Started <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
