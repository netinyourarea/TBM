"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const services = [
  {
    title: "Internet Activation",
    description: "Helping customers get connected quickly with reliable internet setup, activation, and configuration services.",
    tags: ["CONNECTIVITY", "SETUP", "INSTALLATION"],
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
  },
  {
    title: "New Cable Connection",
    description: "Fast and dependable cable installation services through trusted telecom partners.",
    tags: ["CABLE", "TELECOM", "INSTALLATION"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
  },
  {
    title: "Home Security",
    description: "Modern security and smart-home protection solutions designed to keep families safe.",
    tags: ["SECURITY", "SMART HOME", "PROTECTION"],
    image: "/abstract-memory-storage-visualization.jpg",
  },
  {
    title: "Technical Support",
    description: "Expert troubleshooting and technical assistance for connectivity, hardware, and software issues.",
    tags: ["SUPPORT", "TROUBLESHOOTING", "EXPERTISE"],
    image: "/sound-wave-visualization-dark-theme.jpg",
  },
  {
    title: "Bill Pay Services",
    description: "Secure and convenient account and billing support for customers.",
    tags: ["BILLING", "PAYMENTS", "SUPPORT"],
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
  },
]

export function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
  }

  return (
    <section className="relative py-32 px-8 md:px-12 md:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — OUR SERVICES</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Comprehensive Solutions</h2>
      </motion.div>

      {/* Services List */}
      <div ref={containerRef} onMouseMove={handleMouseMove} className="relative">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-8 md:py-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <a
              href="#"
              data-cursor-hover
              className="group flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              {/* Service Number */}
              <span className="font-mono text-xs text-muted-foreground tracking-widest order-1 md:order-none min-w-fit">
                SERVICE {String(index + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex-1">
                <motion.h3
                  className="font-sans text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-white/70 transition-colors duration-300 mb-3"
                  animate={{
                    x: hoveredIndex === index ? 20 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {service.title}
                </motion.h3>
                <p className="font-mono text-xs tracking-widest text-muted-foreground max-w-xl mb-4">
                  {service.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap order-2 md:order-none min-w-fit">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          </motion.div>
        ))}

        {/* Floating Image */}
        <motion.div
          className="absolute pointer-events-none z-50 w-64 h-40 md:w-80 md:h-48 overflow-hidden rounded-lg"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-320%",
          }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.2 }}
        >
          {hoveredIndex !== null && (
            <motion.img
              src={services[hoveredIndex].image}
              alt={services[hoveredIndex].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              style={{
                filter: "grayscale(50%) contrast(1.1)",
              }}
            />
          )}
          {/* Glitch overlay */}
          <div className="absolute inset-0 bg-[#2563eb]/10 mix-blend-overlay" />
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-white/10" />
    </section>
  )
}
