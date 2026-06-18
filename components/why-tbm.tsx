"use client"

import { motion } from "framer-motion"

const reasons = [
  {
    title: "Never Leave Customers Waiting",
    description: "Specialists and live support teams help deliver exceptional customer experiences.",
  },
  {
    title: "Always Live, Even After Hours",
    description: "24/7 availability ensures customers receive support whenever they need assistance.",
  },
  {
    title: "Constant Quality Assurance",
    description: "Continuous monitoring and performance evaluation maintain exceptional service standards.",
  },
  {
    title: "Full Customer Experience Service",
    description: "Complete customer journey management from inquiry through resolution.",
  },
]

export function WhyTBM() {
  return (
    <section className="relative py-24 px-8 md:px-12 md:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — WHY TBM</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Why Partner With Us</h2>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border border-white/10 rounded-lg p-8 md:p-10 group hover:border-white/30 transition-colors duration-300"
          >
            {/* Card Number */}
            <div className="mb-6">
              <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-sans text-2xl md:text-3xl font-light tracking-tight mb-4 group-hover:text-white/80 transition-colors duration-300">
              {reason.title}
            </h3>

            {/* Description */}
            <p className="font-mono text-xs tracking-widest text-muted-foreground leading-relaxed">
              {reason.description}
            </p>

            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20 rounded-bl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
