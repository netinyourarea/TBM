'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function ContactCTA() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative block overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Curtain */}
      <motion.div
        className="absolute inset-0 bg-[#2563eb]"
        initial={{ y: '100%' }}
        animate={{ y: isHovered ? '0%' : '100%' }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Content */}
      <div className="relative py-16 md:py-24 px-8 md:px-12 border-t border-white/10">
        <div className="max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <motion.h2
              className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-balance"
              animate={{
                color: isHovered ? '#050505' : '#fafafa',
              }}
              transition={{ duration: 0.3 }}
            >
              Ready to Partner
              <br />
              <span className="italic">With TBM?</span>
            </motion.h2>
          </div>

          <motion.div
            animate={{
              rotate: isHovered ? 45 : 0,
              color: isHovered ? '#050505' : '#fafafa',
            }}
            transition={{ duration: 0.3 }}
            className="hidden md:block"
          >
            <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16" />
          </motion.div>
        </div>

        {/* CTA Text */}
        <motion.div
          className="mt-8"
          animate={{
            color: isHovered ? '#050505' : '#fafafa',
          }}
          transition={{ duration: 0.3 }}
        >
          <p className="font-mono text-xs tracking-widest">
            Call us at{" "}
            <a href="tel:+19729000786" className="underline hover:opacity-80 transition-opacity">
              +1 (972) 900-0786
            </a>{" "}
            or complete the form above to get started.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
