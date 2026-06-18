'use client'

import { motion } from 'framer-motion'

export function AboutHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-6">01 — OUR STORY</p>
            <h1 className="font-sans text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-balance mb-8">
              Built On
              <br />
              <span className="italic">Service</span>
            </h1>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-6"
          >
            <p className="font-mono text-sm tracking-wide text-muted-foreground leading-relaxed">
              Since our founding, TBM has been dedicated to providing exceptional customer support and telecommunications services across the United States. We believe that great customer experiences build lasting relationships.
            </p>
            <p className="font-mono text-sm tracking-wide text-muted-foreground leading-relaxed">
              Our mission is simple: deliver world-class support that exceeds expectations, solve problems faster than anyone else, and create trust at every touchpoint.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <p className="font-mono text-xs tracking-widest text-muted-foreground mb-2">SCROLL</p>
        <div className="w-px h-8 bg-gradient-to-b from-accent to-transparent mx-auto" />
      </motion.div>
    </section>
  )
}
