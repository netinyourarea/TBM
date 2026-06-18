'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

const stats = [
  {
    number: 8,
    label: 'Years',
    description: 'Industry Experience'
  },
  {
    number: 5000,
    label: 'Partners',
    description: 'Global Network'
  },
  {
    number: 20,
    label: 'Million',
    description: 'Products Installed'
  },
  {
    number: 3,
    label: 'Countries',
    description: 'Worldwide Operations'
  },
  {
    number: 5,
    label: 'Awards',
    description: 'Industry Recognition'
  },
  {
    number: 24,
    label: 'Hours',
    description: 'Customer Support'
  }
]

function CountUp({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  useEffect(() => {
    if (!inView) return

    const duration = 2
    const increment = target / (duration * 60)
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-accent">
        {count}
        {label === 'Million' ? 'M' : label === 'Countries' ? '' : label === 'Awards' ? '' : label === 'Hours' ? '/7' : '+'}
      </div>
    </div>
  )
}

export function ImpactOptimized() {
  return (
    <section className="relative px-6 py-16 md:px-12 md:py-24 lg:py-32 border-t border-white/10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 max-w-3xl"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — BY THE NUMBERS</p>
        <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
          Driving Impact Through Excellence
        </h2>
        <p className="font-mono text-xs tracking-widest text-muted-foreground mt-6 max-w-2xl">
          Our commitment to quality and innovation has shaped the customer support landscape across multiple industries and continents.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            {/* Number with Counter */}
            <div className="mb-3 w-full">
              <CountUp target={stat.number} label={stat.label} />
            </div>

            {/* Label */}
            <p className="font-mono text-[10px] md:text-xs tracking-widest text-muted-foreground mb-2">
              {stat.label}
            </p>

            {/* Description */}
            <p className="font-mono text-[10px] tracking-widest text-foreground/60 leading-tight">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom divider */}
      <div className="mt-16 md:mt-24 pt-12 border-t border-white/10" />
    </section>
  )
}
