'use client'

import { motion } from "framer-motion"

const reasons = [
  {
    id: 1,
    title: "Customer-Centric Excellence",
    description: "Every decision we make is guided by the needs of our customers. We prioritize service quality, responsiveness, and long-term partnerships over short-term gains.",
    metrics: "99.8% Customer Satisfaction",
    image: "/team-culture.png",
    imagePosition: "right",
  },
  {
    id: 2,
    title: "24/7 Continuous Support",
    description: "Our round-the-clock support team ensures your business never goes offline. Multilingual support across US and India operations guarantees assistance whenever you need it.",
    metrics: "Always Available",
    image: "/service-support.png",
    imagePosition: "left",
  },
  {
    id: 3,
    title: "Industry-Leading Expertise",
    description: "With 8+ years of experience serving major telecom partners, we've built unparalleled expertise in customer support, technical solutions, and business operations.",
    metrics: "20M+ Customers Served",
    image: "/impact-growth.png",
    imagePosition: "right",
  },
]

export function WhyTbmRedesigned() {
  return (
    <section className="py-24 px-4 sm:px-8 md:px-12 bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">04 — WHY TBM</p>
        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-light italic text-pretty">
          Built for Enterprise Success
        </h2>
      </motion.div>

      {/* Reasons */}
      <div className="space-y-20">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
              reason.imagePosition === "left" ? "md:grid-flow-col-dense" : ""
            }`}
          >
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: reason.imagePosition === "left" ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 + 0.1 }}
              className="space-y-6"
            >
              <div>
                <span className="font-mono text-xs tracking-widest text-accent uppercase mb-2 block">
                  Reason {String(reason.id).padStart(2, "0")}
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-white text-balance">
                  {reason.title}
                </h3>
              </div>

              <p className="font-mono text-sm tracking-wide text-muted-foreground leading-relaxed">
                {reason.description}
              </p>

              {/* Metric Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block px-6 py-3 border border-accent/30 rounded-lg bg-accent/5"
              >
                <p className="font-mono text-xs tracking-widest text-accent uppercase">{reason.metrics}</p>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 + 0.2 }}
              className="relative h-64 sm:h-72 md:h-80 rounded-xl overflow-hidden group"
            >
              <img
                src={reason.image}
                alt={reason.title}
                className="w-full h-full object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Corner Accent */}
              <motion.div
                className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-accent"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-24 py-12 px-6 sm:px-8 md:px-12 border-t border-white/10 text-center"
      >
        <p className="font-mono text-xs tracking-widest text-muted-foreground mb-6">
          Ready to partner with us?
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-accent text-background font-mono text-xs tracking-widest rounded-full hover:bg-accent/80 transition-colors duration-300"
        >
          GET IN TOUCH
        </motion.button>
      </motion.div>
    </section>
  )
}
