'use client'

import { motion } from "framer-motion"

export function AboutHeroRedesigned() {
  return (
    <section className="min-h-screen flex items-center py-24 md:py-32 px-4 sm:px-8 md:px-12 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#2563eb]/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Left: Typography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8"
          >
            <span className="font-mono text-xs tracking-[0.3em] text-[#2563eb]">ABOUT TOTAL BUSINESS MANAGEMENT</span>

            <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.0]">
              Built On
              <br />
              <span className="text-[#2563eb]">Service.</span>
              <br />
              Driven By
              <br />
              <span className="italic text-white/60">Innovation.</span>
            </h1>

            <p className="font-mono text-xs tracking-wider text-white/50 max-w-lg leading-relaxed">
              For over 8 years, Total Business Management has been the trusted partner for enterprises seeking world-class customer support, technical excellence, and business transformation.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
              {[
                { val: "8+", label: "Years" },
                { val: "5K+", label: "Partners" },
                { val: "20M+", label: "Installs" },
                { val: "3", label: "Countries" },
              ].map((s) => (
                <div key={s.label} className="border-t border-white/10 pt-4">
                  <p className="font-sans text-2xl md:text-3xl font-light text-[#2563eb] mb-1">{s.val}</p>
                  <p className="font-mono text-[10px] tracking-widest text-white/35 uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image collage */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative h-[520px] sm:h-[580px] md:h-[640px]"
          >
            {/* Large primary image */}
            <div className="absolute top-0 right-0 w-[75%] h-[72%] rounded-2xl overflow-hidden">
              <img
                src="/about-hero.png"
                alt="Total Business Management leadership team at Irving Texas headquarters"
                className="w-full h-full object-cover"
                width={800}
                height={580}
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#050505]/40" />
            </div>

            {/* Secondary image bottom-left */}
            <div className="absolute bottom-0 left-0 w-[60%] h-[50%] rounded-2xl overflow-hidden border border-white/8">
              <img
                src="/team-culture.png"
                alt="Total Business Management team culture and work environment"
                className="w-full h-full object-cover"
                width={480}
                height={320}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="absolute top-[38%] left-[8%] bg-[#050505]/90 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-4 shadow-xl"
            >
              <p className="font-sans text-3xl font-light text-[#2563eb] leading-none mb-1">24/7</p>
              <p className="font-mono text-[9px] tracking-[0.25em] text-white/45 uppercase">Always Live</p>
            </motion.div>

            {/* Blue accent stripe */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-6 right-[-12px] w-1 h-24 bg-gradient-to-b from-[#2563eb] to-transparent rounded-full origin-top"
            />

            {/* Bottom-right label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute bottom-4 right-0 w-[72%]"
            >
              <div className="flex items-center gap-3 px-4 py-2.5 bg-[#2563eb]/10 border border-[#2563eb]/20 rounded-full backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse" />
                <p className="font-mono text-[9px] tracking-widest text-[#2563eb]/80 uppercase">Trusted Enterprise Partner — Since 2016</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[9px] tracking-widest text-white/25 uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/25 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
