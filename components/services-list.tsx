'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const services = [
  {
    title: 'Internet Activation',
    description: 'Streamlined activation and onboarding for new internet customers. Fast setup, installation coordination, and immediate service verification.',
    features: ['Same-day Setup', 'Installation Help', 'Speed Tests', 'Billing Setup'],
    image: '/futuristic-data-dashboard-dark-minimal.jpg',
  },
  {
    title: 'Cable Connection Setup',
    description: 'Complete cable service installation and configuration. Equipment provisioning, channel setup, and on-demand service guidance.',
    features: ['Equipment Setup', 'Channel Config', 'Remote Setup', 'HD Activation'],
    image: '/abstract-neural-network-visualization-dark-theme.jpg',
  },
  {
    title: 'Home Security Integration',
    description: 'Smart home security system installation and support. Professional monitoring, system configuration, and emergency response coordination.',
    features: ['System Install', '24/7 Monitoring', 'Mobile Access', 'Emergency Dispatch'],
    image: '/abstract-memory-storage-visualization.jpg',
  },
  {
    title: 'Technical Support',
    description: 'Expert troubleshooting and technical assistance for all service types. Proactive monitoring, preventative maintenance, and rapid issue resolution.',
    features: ['Troubleshooting', 'Equipment Help', 'Network Optimization', 'Speed Boost'],
    image: '/sound-wave-visualization-dark-theme.jpg',
  },
  {
    title: 'Billing Support',
    description: 'Comprehensive billing assistance and account management. Detailed explanations, payment options, and service optimization recommendations.',
    features: ['Bill Review', 'Payment Plans', 'Discounts', 'Account Optimization'],
    image: '/futuristic-data-dashboard-dark-minimal.jpg',
  },
]

export function ServicesList() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — SERVICE OFFERINGS</p>
        <h2 className="font-sans text-4xl md:text-6xl font-light italic">Tailored Support Solutions</h2>
      </motion.div>

      {/* Services List */}
      <div className="max-w-6xl">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-12 md:py-16"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="grid md:grid-cols-3 gap-8">
              {/* Service Info */}
              <div className="md:col-span-2">
                <motion.h3
                  className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-4 group-hover:text-white/70 transition-colors duration-300"
                  animate={{
                    x: hoveredIndex === index ? 20 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {service.title}
                </motion.h3>
                
                <p className="font-mono text-xs tracking-widest text-muted-foreground leading-relaxed mb-6 max-w-2xl">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Service Number */}
              <div className="hidden md:flex items-center justify-end">
                <p className="font-mono text-5xl font-bold text-accent/20">
                  {String(index + 1).padStart(2, '0')}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
