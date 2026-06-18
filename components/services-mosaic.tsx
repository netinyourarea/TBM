'use client'

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const services = [
  {
    id: 1,
    num: "01",
    title: "Internet Activation",
    description: "Fast connectivity setup and end-to-end configuration for residential and business accounts. We work across all major providers.",
    tags: ["CONNECTIVITY", "SETUP"],
    image: "/service-internet.png",
    stat: "99.9% uptime",
  },
  {
    id: 2,
    num: "02",
    title: "Cable Connection",
    description: "Reliable cable installation and subscription management services. Seamless onboarding for new and existing customers.",
    tags: ["CABLE", "INSTALLATION"],
    image: "/service-support.png",
    stat: "24/7 available",
  },
  {
    id: 3,
    num: "03",
    title: "Home Security",
    description: "Smart-home protection solutions with 24/7 monitoring, rapid response protocols, and expert installation.",
    tags: ["SECURITY", "PROTECTION"],
    image: "/service-security.png",
    stat: "Rapid response",
  },
  {
    id: 4,
    num: "04",
    title: "Technical Support",
    description: "Expert troubleshooting and issue resolution. Our trained agents resolve issues in under 2 minutes on average.",
    tags: ["SUPPORT", "EXPERTISE"],
    image: "/service-internet.png",
    stat: "<2 min response",
  },
  {
    id: 5,
    num: "05",
    title: "Bill Pay Services",
    description: "Secure account management and billing support handled by trained financial specialists across all provider platforms.",
    tags: ["BILLING", "SUPPORT"],
    image: "/service-support.png",
    stat: "Fully secure",
  },
]

export function ServicesMosaic() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-28 px-4 sm:px-8 md:px-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-white/35 mb-4">03 — OUR SERVICES</p>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white">
            What We <span className="italic text-white/55">Deliver</span>
          </h2>
        </div>
        <a
          href="/services"
          className="self-start md:self-auto inline-flex items-center gap-2 font-mono text-xs tracking-widest text-white/40 hover:text-white border border-white/10 hover:border-white/25 px-5 py-2.5 rounded-full transition-all duration-300"
        >
          ALL SERVICES →
        </a>
      </motion.div>

      {/* Interactive list */}
      <div className="relative">
        {/* Preview image — floats on the right on desktop */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[38%] pointer-events-none">
          <div className="sticky top-32 h-[480px] rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              {active !== null && (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute inset-0"
                >
                  <img
                    src={services.find(s => s.id === active)?.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-white/60">
                      {services.find(s => s.id === active)?.stat}
                    </span>
                  </div>
                </motion.div>
              )}
              {active === null && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-white/3 border border-white/6 rounded-2xl flex items-center justify-center"
                >
                  <p className="font-mono text-xs tracking-widest text-white/20">HOVER A SERVICE</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Service rows */}
        <div className="lg:pr-[42%]">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="group border-b border-white/8 cursor-pointer"
              onMouseEnter={() => setActive(service.id)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-center justify-between py-6 md:py-7 gap-4">
                {/* Left */}
                <div className="flex items-center gap-5 min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-white/25 shrink-0 w-6">{service.num}</span>
                  <div className="min-w-0">
                    <h3 className={`font-sans text-2xl md:text-3xl lg:text-4xl font-light tracking-tight transition-colors duration-300 ${active === service.id ? 'text-white' : 'text-white/70'}`}>
                      {service.title}
                    </h3>
                    {/* Mobile description */}
                    <motion.p
                      className="lg:hidden font-mono text-[10px] tracking-wider text-white/40 mt-1 leading-relaxed line-clamp-2"
                      animate={{ opacity: active === service.id ? 1 : 0.6 }}
                    >
                      {service.description}
                    </motion.p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="hidden sm:flex gap-2">
                    {service.tags.map(tag => (
                      <span
                        key={tag}
                        className={`font-mono text-[8px] tracking-wider px-2.5 py-1 border rounded-full transition-all duration-300 ${
                          active === service.id
                            ? 'border-[#2563eb]/40 text-[#2563eb]/80'
                            : 'border-white/8 text-white/25'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <motion.div
                    animate={{ rotate: active === service.id ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      active === service.id
                        ? 'border-[#2563eb] text-[#2563eb] bg-[#2563eb]/8'
                        : 'border-white/12 text-white/30'
                    }`}
                  >
                    <span className="text-sm leading-none">+</span>
                  </motion.div>
                </div>
              </div>

              {/* Hover accent */}
              <motion.div
                className="h-px bg-gradient-to-r from-[#2563eb] to-transparent"
                animate={{ scaleX: active === service.id ? 1 : 0, opacity: active === service.id ? 1 : 0 }}
                style={{ originX: 0 }}
                transition={{ duration: 0.35 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
