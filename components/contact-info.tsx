'use client'

import { motion } from 'framer-motion'

const offices = [
  {
    region: 'United States',
    location: 'Head Office - Irving, TX',
    company: 'TBM.LLC - Outsource',
    address: '4425 West Airport Freeway, Irving, TX 75062',
    phone: '+1 (972) 900-0786',
    email: 'hr@totalbusinessmanagementllc.com',
    hours: 'Mon-Fri: 8AM-8PM CST, Sat-Sun: 9AM-6PM CST'
  },
  {
    region: 'International',
    location: 'India Operations Center',
    company: 'TBM.LLC',
    address: '1205 Ambiance Court, Sec 19D, Vashi, Navi Mumbai, Maharashtra 400703',
    phone: '+91 98197 19336',
    email: 'hr@totalbusinessmanagementllc.com',
    hours: 'Mon-Fri: 9AM-9PM IST, Sat: 9AM-5PM IST'
  }
]

export function ContactInfo() {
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
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">02 — REACH OUT</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Office Locations</h2>
      </motion.div>

      {/* Offices Grid */}
      <div className="max-w-6xl grid md:grid-cols-2 gap-12 md:gap-16">
        {offices.map((office, index) => (
          <motion.div
            key={office.region}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="border border-white/10 rounded-lg p-8 md:p-12 hover:border-accent/30 transition-colors duration-300"
          >
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.3em] text-accent mb-2">OFFICE</p>
              <h3 className="font-sans text-3xl md:text-4xl font-light">
                {office.region}
              </h3>
              <p className="font-mono text-xs tracking-widest text-accent mt-2">
                {office.company}
              </p>
              <p className="font-mono text-xs tracking-widest text-muted-foreground mt-1">
                {office.location}
              </p>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">ADDRESS</p>
                <p className="font-mono text-sm text-white leading-relaxed">
                  {office.address}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">PHONE</p>
                <a href={`tel:${office.phone}`} className="font-mono text-sm text-accent hover:text-accent/80 transition-colors">
                  {office.phone}
                </a>
              </div>

              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">EMAIL</p>
                <a href={`mailto:${office.email}`} className="font-mono text-sm text-accent hover:text-accent/80 transition-colors">
                  {office.email}
                </a>
              </div>

              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">HOURS</p>
                <p className="font-mono text-xs text-white leading-relaxed">
                  {office.hours}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
