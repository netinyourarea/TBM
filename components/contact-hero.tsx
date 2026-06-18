'use client'

import { motion } from 'framer-motion'

export function ContactHero() {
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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-6">01 — GET IN TOUCH</p>
          <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-balance mb-8">
            Let's Start a
            <br />
            <span className="italic">Conversation</span>
          </h1>
          <p className="font-mono text-sm md:text-base tracking-wide text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about our services or ready to partner with TBM? We'd love to hear from you. Contact our team and let's explore how we can help transform your customer support operations.
          </p>
        </motion.div>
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
