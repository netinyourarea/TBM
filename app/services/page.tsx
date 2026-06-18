import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services-hero"
import { ServicesFeatures } from "@/components/services-features"
import { ServicesList } from "@/components/services-list"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SectionBlend } from "@/components/section-blend"

const BASE_URL = "https://netinyourarea.github.io/TBM"

export const metadata: Metadata = {
  title: "Customer Support Services | Total Business Management",
  description:
    "Explore Total Business Management's comprehensive service portfolio — internet activation, cable connection, home security, technical support, and bill pay services. Available 24/7 across the United States.",
  keywords: [
    "customer support services",
    "internet activation support",
    "cable connection services",
    "home security monitoring",
    "technical support outsourcing",
    "bill pay services",
    "telecom support",
    "call center services Irving TX",
  ],
  alternates: { canonical: `${BASE_URL}/services` },
  openGraph: {
    title: "Customer Support Services | Total Business Management",
    description:
      "24/7 customer support services including internet activation, cable, home security, technical support, and billing — serving enterprise clients across the US.",
    url: `${BASE_URL}/services`,
    images: [{ url: "/tbm-logo.png", width: 1200, height: 630, alt: "TBM Customer Support Services" }],
  },
}

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Customer Support Services — Total Business Management",
  url: `${BASE_URL}/services`,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
    ],
  },
  mainEntity: {
    "@type": "ItemList",
    name: "TBM Customer Support Services",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Internet Activation", description: "Fast connectivity setup and end-to-end configuration for residential and business accounts." },
      { "@type": "ListItem", position: 2, name: "Cable Connection", description: "Reliable cable installation and subscription management services." },
      { "@type": "ListItem", position: 3, name: "Home Security", description: "Smart-home protection solutions with 24/7 monitoring." },
      { "@type": "ListItem", position: 4, name: "Technical Support", description: "Expert troubleshooting and issue resolution with under 2-minute response times." },
      { "@type": "ListItem", position: 5, name: "Bill Pay Services", description: "Secure account management and billing support." },
    ],
  },
}

export default function ServicesPage() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <CustomCursor />
      <Navbar />
      <main id="main-content" role="main">
        <ServicesHero />
        <SectionBlend />
        <ServicesFeatures />
        <SectionBlend />
        <ServicesList />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
