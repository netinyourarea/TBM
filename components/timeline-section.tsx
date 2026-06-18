'use client'

import { motion } from 'framer-motion'

const timeline = [
  {
    year: '2015',
    title: 'Founded',
    description: 'TBM launched with a vision to revolutionize customer support in the telecom industry.'
  },
  {
    year: '2017',
    title: 'Rapid Expansion',
    description: 'Established operations across 50+ cities with 1,000+ support specialists.'
  },
  {
    year: '2019',
    title: 'Industry Recognition',
    description: 'Received multiple awards for customer satisfaction and service excellence.'
  },
  {
    year: '2021',
    title: 'Global Reach',
    description: 'Expanded internationally with support centers in multiple countries.'
  },
  {
    year: '2023',
    title: 'AI Integration',
    description: 'Launched AI-powered support tools for faster resolution and better experiences.'
  },
  {
    year: 'Today',
    title: 'Market Leader',
    description: 'Serving millions of customers with best-in-class support and telecom services.'
  },
]

export function TimelineSection() {
  return (
    <section className="relative py-24 md:py-32 px-8 md:px-12 bg-background">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 max-w-6xl"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — OUR JOURNEY</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Growth Through Excellence</h2>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-6xl">
        {timeline.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-12 md:py-16 group"
          >
            <div className="grid md:grid-cols-4 gap-8">
              {/* Year */}
              <div>
                <p className="font-mono text-2xl md:text-3xl font-bold text-accent">
                  {item.year}
                </p>
              </div>

              {/* Content */}
              <div className="md:col-span-3">
                <h3 className="font-sans text-2xl md:text-3xl font-light mb-3 group-hover:text-white/80 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-mono text-xs tracking-widest text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
