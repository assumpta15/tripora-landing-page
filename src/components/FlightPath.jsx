import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// Signature element: a boarding-pass style flight route that draws itself in
// as the user scrolls, with a plane travelling along the path.
export default function FlightPath() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const pathD = 'M 20 40 C 160 -10, 340 90, 480 40 C 620 -10, 780 90, 940 40'

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-0 top-[86px] hidden lg:block">
      <svg
        viewBox="0 0 960 80"
        className="h-20 w-full text-accent/35"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d={pathD}
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="8 10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
        <motion.g
          initial={{ offsetDistance: '0%', opacity: 0 }}
          animate={isInView ? { offsetDistance: '100%', opacity: 1 } : {}}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          style={{ offsetPath: `path('${pathD}')`, offsetRotate: 'auto' }}
        >
          <path d="M0 0 L14 5 L0 10 L3 5 Z" fill="#3E63DD" transform="translate(-4,-5) rotate(90)" />
        </motion.g>
      </svg>
    </div>
  )
}
