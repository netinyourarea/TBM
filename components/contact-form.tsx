'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' })
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <section className="relative py-24 md:py-32 px-8 md:px-12 bg-background">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 max-w-6xl"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — CONTACT US</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Send us a Message</h2>
      </motion.div>

      {/* Form Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl border border-white/10 rounded-lg p-8 md:p-12"
      >
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <h3 className="font-sans text-3xl md:text-4xl font-light mb-4">
              Thank You!
            </h3>
            <p className="font-mono text-sm tracking-wide text-muted-foreground">
              We've received your message and will be in touch shortly.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name & Email Row */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                  FULL NAME
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder-muted-foreground"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder-muted-foreground"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Phone & Company Row */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                  PHONE NUMBER
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder-muted-foreground"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                  COMPANY
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder-muted-foreground"
                  placeholder="Company name"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                SUBJECT
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 text-white"
              >
                <option value="" className="bg-background">Select a subject</option>
                <option value="services" className="bg-background">Customer Support Services</option>
                <option value="partnership" className="bg-background">Partnership Inquiry</option>
                <option value="support" className="bg-background">Technical Support</option>
                <option value="sales" className="bg-background">Sales Inquiry</option>
                <option value="other" className="bg-background">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block font-mono text-xs tracking-widest text-muted-foreground mb-3">
                MESSAGE
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder-muted-foreground resize-none"
                placeholder="Tell us how we can help..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-accent text-background font-mono text-xs tracking-widest rounded-full hover:bg-accent/80 transition-colors duration-300 mt-8"
            >
              SEND MESSAGE
            </motion.button>
          </form>
        )}
      </motion.div>
    </section>
  )
}
