'use client'

import { motion } from 'framer-motion'

export function ServicesHero() {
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
          <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-6">01 — COMPREHENSIVE SOLUTIONS</p>
          <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-balance mb-8">
            Customer Support
            <br />
            <span className="italic">Services</span>
          </h1>
          <p className="font-mono text-sm md:text-base tracking-wide text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            End-to-end customer support solutions designed to enhance satisfaction, drive retention, and build lasting relationships. From technical troubleshooting to billing assistance, we deliver excellence at every touchpoint.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
          >
            <a
              href="#services-list"
              data-cursor-hover
              aria-label="Explore all TBM customer support services"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background font-mono text-xs tracking-widest rounded-full hover:bg-accent/80 transition-colors duration-300"
            >
              EXPLORE SERVICES
            </a>
            <a
              href="tel:+19729000786"
              data-cursor-hover
              aria-label="Call Total Business Management sales team"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white font-mono text-xs tracking-widest rounded-full hover:bg-white/10 transition-colors duration-300"
            >
              CONTACT SALES
            </a>
          </motion.div>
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
