'use client'

import { motion } from 'framer-motion'

const reasons = [
  {
    number: '01',
    title: '24/7 Always Available',
    description: 'Round-the-clock support means customers never wait. We\'re here when they need us most.'
  },
  {
    number: '02',
    title: 'Expert Specialists',
    description: 'Certified, trained professionals with deep technical knowledge across all services.'
  },
  {
    number: '03',
    title: 'Proven Track Record',
    description: 'Years of experience, millions of satisfied customers, and consistent industry recognition.'
  },
  {
    number: '04',
    title: 'Cutting-Edge Technology',
    description: 'AI-powered tools, advanced analytics, and modern platforms for seamless experiences.'
  },
  {
    number: '05',
    title: 'Personalized Service',
    description: 'We treat each customer as unique, customizing solutions to their specific needs.'
  },
  {
    number: '06',
    title: 'Partnership Approach',
    description: 'Your success is our mission. We work as true partners to drive mutual growth.'
  },
]

export function WhyChooseTBM() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — WHY CHOOSE US</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Why TBM Leads</h2>
      </motion.div>

      {/* Reasons Grid */}
      <div className="max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.08 }}
            className="border border-white/10 rounded-lg p-8 hover:border-accent/50 transition-colors duration-300 group"
          >
            <p className="font-mono text-lg tracking-widest text-accent font-bold mb-4">
              {reason.number}
            </p>
            
            <h3 className="font-sans text-xl md:text-2xl font-light mb-3 group-hover:text-white/80 transition-colors duration-300">
              {reason.title}
            </h3>
            
            <p className="font-mono text-xs tracking-widest text-muted-foreground leading-relaxed">
              {reason.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
