'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'

const reasons = [
  {
    num: '01',
    title: '24/7 Support',
    sub: 'Always Live',
    description: 'Round-the-clock customer assistance — absolutely essential for any business advertising on TV, radio, or sending out printed mailers.',
    stat: '24/7',
    color: '#2563eb',
  },
  {
    num: '02',
    title: 'Lightning Fast',
    sub: 'Under 2 Minutes',
    description: 'Advanced routing and AI assistance ensure your customers are never left waiting. Speed is our baseline, not a feature.',
    stat: '<2m',
    color: '#7c3aed',
  },
  {
    num: '03',
    title: 'Expert Team',
    sub: '8+ Years Avg.',
    description: 'Our agents undergo rigorous training with internal assessment tools to ensure every interaction is handled perfectly.',
    stat: '8yr',
    color: '#059669',
  },
  {
    num: '04',
    title: 'Data Secure',
    sub: 'Enterprise Grade',
    description: 'Enterprise-grade security with full compliance to all regulations — every customer interaction protected end-to-end.',
    stat: 'SSL',
    color: '#d97706',
  },
  {
    num: '05',
    title: 'Scalable Growth',
    sub: '3 Countries',
    description: 'Infrastructure built to grow with your business — from startup to enterprise scale, spanning the US and beyond.',
    stat: '5K+',
    color: '#dc2626',
  },
  {
    num: '06',
    title: '99.9% Uptime',
    sub: 'Always On',
    description: 'Guaranteed reliability with redundant systems and backup protocols. Your customers always get through.',
    stat: '99.9',
    color: '#0891b2',
  },
]

function FeatureRow({ reason, index }: { reason: typeof reasons[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.07 }}
      className="group border-b border-white/8 cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between py-5 md:py-6 px-0 gap-4 md:gap-8">
        {/* Left: number + title */}
        <div className="flex items-center gap-4 md:gap-8 min-w-0">
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/25 shrink-0">{reason.num}</span>
          <div className="min-w-0">
            <h3 className="font-sans text-xl md:text-3xl lg:text-4xl font-light tracking-tight text-white group-hover:text-white transition-colors leading-none">
              {reason.title}
            </h3>
            <p className="font-mono text-[10px] tracking-widest mt-1 transition-colors duration-300" style={{ color: open ? reason.color : 'rgba(255,255,255,0.3)' }}>
              {reason.sub}
            </p>
          </div>
        </div>

        {/* Right: stat + expand */}
        <div className="flex items-center gap-6 shrink-0">
          <span
            className="hidden sm:block font-mono text-3xl md:text-4xl font-bold transition-all duration-300"
            style={{ color: open ? reason.color : 'rgba(255,255,255,0.06)' }}
          >
            {reason.stat}
          </span>
          <motion.div
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:border-white/30 group-hover:text-white/70 transition-all duration-300"
          >
            +
          </motion.div>
        </div>
      </div>

      {/* Expandable description */}
      <AnimateHeight isOpen={open} color={reason.color} description={reason.description} />
    </motion.div>
  )
}

function AnimateHeight({ isOpen, description, color }: { isOpen: boolean; description: string; color: string }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="overflow-hidden"
    >
      <div className="pb-6 pl-12 md:pl-20 pr-16">
        <div className="w-8 h-0.5 mb-4 rounded-full" style={{ backgroundColor: color }} />
        <p className="font-mono text-xs tracking-wider text-white/55 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export function WhyTbmOptimized() {
  return (
    <section className="relative px-6 py-20 md:px-12 md:py-32 border-t border-white/8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-xs tracking-[0.3em] text-white/35 mb-4">03 — WHY CHOOSE TBM</p>
          <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05]">
            Built for
            <br />
            <span className="italic text-white/60">Enterprise Success</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-mono text-[11px] tracking-wider text-white/40 leading-relaxed max-w-xs md:text-right"
        >
          8 years of industry experience.
          <br />
          5,000+ business partners.
          <br />
          Operations across 3 countries.
        </motion.p>
      </div>

      {/* Feature rows */}
      <div>
        {reasons.map((reason, index) => (
          <FeatureRow key={reason.num} reason={reason} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-14 flex flex-col sm:flex-row gap-4"
      >
        <a
          href="tel:+19729000786"
          className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#2563eb] text-white font-mono text-xs tracking-widest rounded-full hover:bg-[#1d4ed8] transition-colors duration-300"
        >
          CALL NOW — +1 (972) 900-0786
        </a>
        <a
          href="/contact"
          className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/15 text-white/70 font-mono text-xs tracking-widest rounded-full hover:border-white/30 hover:text-white transition-all duration-300"
        >
          CONTACT US →
        </a>
      </motion.div>
    </section>
  )
}
