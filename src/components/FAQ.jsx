import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'How do I book a flight or hotel?',
    a: 'Search your destination and dates on the homepage, compare the options that come back, and complete checkout in a few clicks. Your confirmation lands in your inbox instantly.',
  },
  {
    q: 'Can I cancel or change my booking?',
    a: 'Most bookings can be changed or cancelled from your account up to 24 hours before travel, subject to the fare or rate rules shown at checkout.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'Refund eligibility depends on the airline, hotel, or provider\u2019s policy. We show you the exact terms before you pay, so there are no surprises later.',
  },
  {
    q: 'How can I contact customer support?',
    a: 'Our team is available 24/7 through live chat in the app, email, or phone \u2014 whichever is easiest wherever you are in the world.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="container-x py-20">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow">Good to know</span>
        <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">Frequently Asked Questions</h2>
      </div>

      <div className="mx-auto mt-10 max-w-2xl divide-y divide-navy/5 rounded-xl2 bg-white px-6 shadow-card">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div key={item.q} className="py-5">
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-navy">{item.q}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-accent">
                  <ChevronDown size={18} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-sm leading-relaxed text-slate-500">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
