"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  const [time, setTime] = useState("")
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, "0")
      const minutes = now.getMinutes().toString().padStart(2, "0")
      const seconds = now.getSeconds().toString().padStart(2, "0")
      const milliseconds = now.getMilliseconds().toString().padStart(3, "0")
      setTime(`${hours}:${minutes}:${seconds}.${milliseconds}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 10)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="relative">
      {/* Main CTA */}
      <motion.a
        href="tel:+19729000786"
        data-cursor-hover
        className="relative block overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Curtain */}
        <motion.div
          className="absolute inset-0 bg-[#2563eb]"
          initial={{ y: "100%" }}
          animate={{ y: isHovered ? "0%" : "100%" }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        {/* Content */}
        <div className="relative py-16 md:py-24 px-8 md:px-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <motion.h2
                className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-center md:text-left mb-2"
                animate={{
                  color: isHovered ? "#050505" : "#fafafa",
                }}
                transition={{ duration: 0.3 }}
              >
                Let's Build Better
                <br />
                Customer Experiences
                <br />
                <span className="italic">Together</span>
              </motion.h2>
              <motion.p
                className="font-mono text-xs tracking-widest text-center md:text-left"
                animate={{
                  color: isHovered ? "#050505" : "rgba(255,255,255,0.6)",
                }}
                transition={{ duration: 0.3 }}
              >
                Partner with Total Business Management to deliver exceptional customer support and business growth.
              </motion.p>
            </div>

            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                color: isHovered ? "#050505" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
              className="hidden md:block"
            >
              <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16" />
            </motion.div>
          </div>
          
          {/* CTA Button */}
          <motion.div
            className="flex justify-center md:justify-start mt-8"
            animate={{
              color: isHovered ? "#050505" : "#fafafa",
            }}
            transition={{ duration: 0.3 }}
          >
            <span className="font-mono text-xs tracking-widest">CONTACT TOTAL BUSINESS MANAGEMENT →</span>
          </motion.div>
        </div>
      </motion.a>

      {/* Footer Info */}
      <div className="px-8 md:px-12 py-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Local Time */}
          <div className="font-mono text-xs tracking-widest text-muted-foreground">
            <span className="mr-2">LOCAL TIME</span>
            <span className="text-white tabular-nums">{time}</span>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/company/total-business-management-llc" },
              { label: "Contact", href: "/contact" },
              { label: "Support", href: "tel:+19729000786" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-cursor-hover
                className="font-mono text-xs tracking-widest text-muted-foreground hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs tracking-widest text-muted-foreground">© Total Business Management LLC {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  )
}
