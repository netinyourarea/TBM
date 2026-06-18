"use client"

import { motion } from "framer-motion"

const logos = [
  "/partner-1.avif",
  "/partner-2.avif",
  "/partner-3.avif",
  "/partner-4.avif",
  "/partner-5.avif",
  "/partner-6.avif",
  "/partner-7.avif",
  "/partner-8.avif",
  "/partner-9.avif",
]

function LogoTrack() {
  const duplicated = [...logos, ...logos, ...logos, ...logos]

  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex items-center gap-12 md:gap-20"
        style={{ width: "fit-content" }}
        animate={{ x: ["0%", "-25%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {duplicated.map((src, index) => (
          <div
            key={index}
            className="shrink-0 flex items-center justify-center w-36 h-16 md:w-44 md:h-20"
          >
            <img
              src={src}
              alt={`Partner ${(index % logos.length) + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function PartnersMarquee() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden border-t border-white/8">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#050505] to-transparent" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-8 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-white/35 mb-3">05 — TRUSTED PARTNERS</p>
          <h2 className="font-sans text-3xl md:text-4xl font-light text-white">
            Industry <span className="italic text-white/55">Leaders</span>
          </h2>
        </div>
        <p className="font-mono text-[10px] tracking-widest text-white/30 max-w-xs md:text-right">
          Authorized reseller and service partner<br />for the nation's top providers.
        </p>
      </motion.div>

      {/* Single marquee row */}
      <LogoTrack />
    </section>
  )
}
