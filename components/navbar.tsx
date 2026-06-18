"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Skip to main content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#2563eb] focus:text-white focus:rounded-full focus:font-mono focus:text-xs focus:tracking-widest"
      >
        SKIP TO MAIN CONTENT
      </a>

      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "px-4 pt-4 md:px-8 md:pt-5" : ""}`}>
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`transition-all duration-500 ${
            isScrolled
              ? "bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl max-w-5xl mx-auto"
              : "bg-transparent"
          }`}
        >
          <nav aria-label="Main navigation" className={`flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "px-5 py-3 md:px-7 md:py-3.5" : "px-6 py-5 md:px-12 md:py-6"
          }`}>
            {/* Logo */}
            <a href="/" aria-label="Total Business Management - Home" className="group hover:opacity-80 transition-opacity duration-300 flex items-center gap-2">
              <motion.div
                className="w-0.5 bg-[#2563eb] rounded-full transition-all duration-500"
                animate={{ height: isScrolled ? 24 : 32 }}
              />
              <motion.span
                className="font-sans font-bold tracking-tight text-white transition-all duration-500"
                animate={{ fontSize: isScrolled ? "1.25rem" : "1.5rem" }}
              >
                TBM
              </motion.span>
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-6 lg:gap-8" role="list">
              {navLinks.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group relative font-mono text-xs tracking-wider text-white/60 hover:text-white transition-colors duration-300"
                  >
                    <span className="text-[#2563eb] mr-1">0{index + 1}</span>
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-2">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-4 py-2 border border-white/20 text-white/80 font-mono text-xs tracking-widest rounded-full hover:bg-white/8 hover:text-white transition-all duration-300"
              >
                CONTACT US
              </motion.a>
              <motion.a
                href="tel:+19729000786"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-4 py-2 bg-[#2563eb] text-white font-mono text-xs tracking-widest rounded-full hover:bg-[#1d4ed8] transition-colors duration-300"
              >
                CALL NOW
              </motion.a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <motion.span animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-white origin-center" />
              <motion.span animate={isMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }} className="w-5 h-px bg-white" />
              <motion.span animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-white origin-center" />
            </button>
          </nav>
        </motion.header>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            id="mobile-menu"
            role="dialog"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl md:hidden"
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center border border-white/10 rounded-full text-white/50 hover:text-white transition-colors text-sm"
            >
              ✕
            </button>

            <nav className="flex flex-col items-center justify-center h-full gap-5">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: index * 0.07 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-sans tracking-tight text-white hover:text-[#2563eb] transition-colors duration-300"
                >
                  <span className="text-[#2563eb] font-mono text-xs mr-2">0{index + 1}</span>
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 mt-6 w-full max-w-[240px]">
                <motion.a
                  href="/contact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.36 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-center px-5 py-2.5 border border-white/20 text-white font-mono text-xs tracking-widest rounded-full hover:bg-white/8 transition-colors"
                >
                  CONTACT US
                </motion.a>
                <motion.a
                  href="tel:+19729000786"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.42 }}
                  className="text-center px-5 py-2.5 bg-[#2563eb] text-white font-mono text-xs tracking-widest rounded-full hover:bg-[#1d4ed8] transition-colors"
                >
                  CALL NOW
                </motion.a>
              </div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.48 }} className="font-mono text-[10px] tracking-widest text-white/30 mt-2">
                +1 (972) 900-0786
              </motion.p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
