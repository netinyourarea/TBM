'use client'

import { motion } from "framer-motion"

export function MissionVision() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-8 md:px-12 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-8 sm:p-12 rounded-xl border border-white/10 hover:border-accent/30 transition-colors duration-300 group"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Icon */}
            <div className="w-12 h-12 rounded-lg border border-accent flex items-center justify-center text-accent text-xl group-hover:scale-110 transition-transform duration-300">
              🎯
            </div>

            {/* Title */}
            <h3 className="font-sans text-3xl sm:text-4xl font-light tracking-tight">
              Our <span className="text-accent">Mission</span>
            </h3>

            {/* Content */}
            <p className="font-mono text-sm tracking-wide text-muted-foreground leading-relaxed">
              To deliver exceptional customer support and business solutions that empower enterprises to thrive. We are committed to creating meaningful connections between companies and their customers through innovative technology, dedicated service, and unwavering excellence.
            </p>

            {/* Highlight */}
            <motion.div
              whileHover={{ x: 8 }}
              className="flex items-start gap-4 pt-4 border-t border-white/10"
            >
              <span className="text-accent text-xl mt-1">→</span>
              <div>
                <p className="font-mono text-xs tracking-widest text-accent uppercase mb-1">Core Principle</p>
                <p className="font-mono text-sm text-muted-foreground">Every customer interaction is an opportunity to build trust</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative p-8 sm:p-12 rounded-xl border border-white/10 hover:border-accent/30 transition-colors duration-300 group"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Icon */}
            <div className="w-12 h-12 rounded-lg border border-accent flex items-center justify-center text-accent text-xl group-hover:scale-110 transition-transform duration-300">
              🚀
            </div>

            {/* Title */}
            <h3 className="font-sans text-3xl sm:text-4xl font-light tracking-tight">
              Our <span className="text-accent">Vision</span>
            </h3>

            {/* Content */}
            <p className="font-mono text-sm tracking-wide text-muted-foreground leading-relaxed">
              To become the most trusted and innovative global partner for customer support and business solutions. We envision a world where every enterprise has access to world-class support services that drive growth, improve customer satisfaction, and enable business transformation at scale.
            </p>

            {/* Highlight */}
            <motion.div
              whileHover={{ x: 8 }}
              className="flex items-start gap-4 pt-4 border-t border-white/10"
            >
              <span className="text-accent text-xl mt-1">→</span>
              <div>
                <p className="font-mono text-xs tracking-widest text-accent uppercase mb-1">Future Focus</p>
                <p className="font-mono text-sm text-muted-foreground">Global expansion and continuous innovation</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Values Statement */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-white/10"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-6">Our Commitment</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {[
            { label: "Excellence", description: "In every interaction" },
            { label: "Innovation", description: "Driving change forward" },
            { label: "Integrity", description: "Building lasting trust" },
            { label: "Impact", description: "Creating real value" },
          ].map((value, index) => (
            <motion.div
              key={value.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <h4 className="font-sans text-xl sm:text-2xl font-light mb-2 text-accent">
                {value.label}
              </h4>
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
