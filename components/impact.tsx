"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const metrics = [
  {
    label: "Years Experience",
    value: 8,
  },
  {
    label: "Business Partners",
    value: 5000,
    suffix: "K",
  },
  {
    label: "Products Installed",
    value: 20,
    suffix: "M",
  },
  {
    label: "Countries Worldwide",
    value: 3,
  },
  {
    label: "Industry Awards",
    value: 5,
  },
]

function CountUpNumber({ from = 0, to, duration = 2, suffix = "" }: { from?: number; to: number; duration?: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(from)

  useEffect(() => {
    let animationFrame: NodeJS.Timeout
    const startTime = Date.now()

    const animate = () => {
      const now = Date.now()
      const progress = Math.min((now - startTime) / (duration * 1000), 1)
      const currentValue = Math.floor(from + (to - from) * progress)
      setDisplayValue(currentValue)

      if (progress < 1) {
        animationFrame = setTimeout(animate, 16)
      }
    }

    animationFrame = setTimeout(animate, 16)

    return () => clearTimeout(animationFrame)
  }, [from, to, duration])

  return (
    <>
      {displayValue}
      {suffix}
    </>
  )
}

export function Impact() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">06 — OUR IMPACT</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">By The Numbers</h2>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="flex flex-col justify-start"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white mb-4">
                <CountUpNumber to={metric.value} duration={2} suffix={metric.suffix} />
              </div>
            </motion.div>
            <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground">{metric.label.toUpperCase()}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
