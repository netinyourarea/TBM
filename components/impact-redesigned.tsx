'use client'

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const stats = [
  {
    value: 8,
    suffix: "+",
    label: "Years of Excellence",
    description: "Delivering world-class customer support since 2016, trusted by enterprises worldwide.",
    index: "01",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Business Partners",
    description: "A growing network of enterprise clients across telecom, retail, and services sectors.",
    index: "02",
  },
  {
    value: 20,
    suffix: "M+",
    label: "Products Installed",
    description: "Seamless product installations and activations handled with precision and speed.",
    index: "03",
  },
  {
    value: 3,
    suffix: "",
    label: "Countries Worldwide",
    description: "Operations spanning the United States, India, and expanding internationally.",
    index: "04",
  },
  {
    value: 5,
    suffix: "",
    label: "Industry Awards",
    description: "Recognized for outstanding service quality, innovation, and customer satisfaction.",
    index: "05",
  },
]

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let frame = 0
    const totalFrames = 80
    const timer = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (frame >= totalFrames) {
        setCount(target)
        clearInterval(timer)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [active, target])

  return <>{count}{suffix}</>
}

export function ImpactRedesigned() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#2563eb]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-white/35 mb-4">05 — BY THE NUMBERS</p>
          <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05]">
            Our Impact
            <br />
            <span className="italic text-white/50">& Growth</span>
          </h2>
        </div>
        <p className="font-mono text-[10px] tracking-wider text-white/30 max-w-xs md:text-right leading-relaxed">
          Continuously growing and expanding our reach<br />to serve more enterprises with excellence.
        </p>
      </motion.div>

      {/* Stats — large horizontal rows */}
      <div className="space-y-0">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[60px_1fr_260px_180px] items-center gap-4 md:gap-8 py-6 md:py-8 border-b border-white/8 hover:border-white/16 transition-colors duration-300"
          >
            {/* Index */}
            <span className="font-mono text-[10px] tracking-[0.3em] text-white/20 group-hover:text-white/40 transition-colors duration-300 hidden md:block">
              {stat.index}
            </span>

            {/* Label */}
            <h3 className="font-sans text-xl md:text-2xl lg:text-3xl font-light text-white/70 group-hover:text-white tracking-tight transition-colors duration-300">
              {stat.label}
            </h3>

            {/* Description — hidden on mobile */}
            <p className="hidden md:block font-mono text-[10px] tracking-wider text-white/30 group-hover:text-white/50 leading-relaxed transition-colors duration-300">
              {stat.description}
            </p>

            {/* Big number */}
            <div className="text-right md:text-right">
              <span className="font-sans text-4xl md:text-5xl lg:text-6xl font-light text-[#2563eb] tabular-nums leading-none">
                <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom image + CTA strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {/* Image card */}
        <div className="relative h-52 md:h-64 rounded-2xl overflow-hidden">
          <img src="/impact-growth.png" alt="Total Business Management business growth chart showing 8 years of expansion" className="w-full h-full object-cover" width={600} height={256} loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/70 via-[#050505]/30 to-transparent" />
          <div className="absolute bottom-5 left-5">
            <p className="font-mono text-[9px] tracking-[0.3em] text-white/50 uppercase mb-1">Est. 2016</p>
            <p className="font-sans text-2xl font-light text-white">Irving, TX</p>
          </div>
        </div>

        {/* CTA card */}
        <div className="relative rounded-2xl border border-white/8 bg-white/2 p-7 md:p-8 flex flex-col justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#2563eb]/8 rounded-full blur-3xl pointer-events-none" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-white/30 mb-4">WORK WITH US</p>
            <p className="font-sans text-2xl md:text-3xl font-light text-white leading-snug">
              Ready to scale your<br />
              <span className="italic text-white/55">customer support?</span>
            </p>
          </div>
          <div className="flex gap-3 mt-8">
            <a
              href="tel:+19729000786"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563eb] text-white font-mono text-xs tracking-widest rounded-full hover:bg-[#1d4ed8] transition-colors duration-300"
            >
              CALL NOW
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/12 text-white/60 font-mono text-xs tracking-widest rounded-full hover:border-white/25 hover:text-white transition-all duration-300"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
