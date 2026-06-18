'use client'

import { motion } from 'framer-motion'

const features = [
  {
    number: '01',
    title: 'Multi-Channel Support',
    description: 'Seamless customer service across phone, email, chat, and social media platforms. Unified ticketing system ensures consistent quality and rapid response times across all channels.',
    metrics: ['24/7 Available', 'Sub-5min Response', 'Multi-language']
  },
  {
    number: '02',
    title: 'Technical Expertise',
    description: 'Certified technicians providing advanced troubleshooting for connectivity, equipment, and service issues. Proactive diagnostics minimize downtime and customer frustration.',
    metrics: ['99.9% Resolution', 'Expert Certified', 'IoT Ready']
  },
  {
    number: '03',
    title: 'Quality Assurance',
    description: 'Comprehensive quality monitoring and continuous improvement programs. Regular audits, customer satisfaction scores, and real-time coaching ensure excellence.',
    metrics: ['95%+ CSAT', 'Real-time QA', 'NPS Focused']
  }
]

export function ServicesFeatures() {
  return (
    <section className="relative py-24 md:py-32 px-8 md:px-12 bg-background">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">02 — WHY TBM</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Premium Service Delivered</h2>
      </motion.div>

      {/* Features Grid */}
      <div className="max-w-6xl grid md:grid-cols-3 gap-8 md:gap-12">
        {features.map((feature, index) => (
          <motion.div
            key={feature.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="border border-white/10 rounded-lg p-8 hover:border-accent/30 transition-colors duration-300 group"
          >
            <div className="mb-6">
              <p className="font-mono text-xl tracking-widest text-accent font-bold">{feature.number}</p>
            </div>
            
            <h3 className="font-sans text-2xl md:text-3xl font-light mb-4 group-hover:text-white/80 transition-colors duration-300">
              {feature.title}
            </h3>
            
            <p className="font-mono text-xs tracking-wider text-muted-foreground leading-relaxed mb-6">
              {feature.description}
            </p>

            {/* Metrics */}
            <div className="flex flex-wrap gap-2">
              {feature.metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-3 py-1 text-[10px] font-mono tracking-widest border border-white/10 rounded-full text-muted-foreground"
                >
                  {metric}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
