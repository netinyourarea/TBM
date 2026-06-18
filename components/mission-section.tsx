'use client'

import { motion } from 'framer-motion'

const values = [
  {
    title: 'Customer First',
    description: 'Every decision we make starts with our customers. Their success is our success.'
  },
  {
    title: 'Quality Always',
    description: 'Excellence is not an option—it\'s our standard. We never compromise on service quality.'
  },
  {
    title: 'Innovation Driven',
    description: 'We embrace new technologies and methods to serve customers better every day.'
  },
  {
    title: 'Team Focused',
    description: 'Our diverse, talented team is the heart of everything we accomplish.'
  },
  {
    title: 'Reliability',
    description: 'Customers trust us to be there. We deliver consistent, dependable service 24/7.'
  },
  {
    title: 'Growth Mindset',
    description: 'We continuously learn, adapt, and improve to stay ahead in the industry.'
  },
]

export function MissionSection() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">02 — CORE VALUES</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">What We Stand For</h2>
      </motion.div>

      {/* Values Grid */}
      <div className="max-w-6xl grid md:grid-cols-2 gap-8 md:gap-12">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="border-l border-accent/30 pl-6"
          >
            <h3 className="font-sans text-2xl md:text-3xl font-light mb-3">
              {value.title}
            </h3>
            <p className="font-mono text-xs tracking-widest text-muted-foreground leading-relaxed">
              {value.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
