import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { ServicesMosaic } from "@/components/services-mosaic"
import { WhyTbmOptimized } from "@/components/why-tbm-optimized"
import { PartnersMarquee } from "@/components/partners-marquee"
import { ImpactOptimized } from "@/components/impact-optimized"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SectionBlend } from "@/components/section-blend"

const BASE_URL = "https://netinyourarea.github.io/TBM"

export const metadata: Metadata = {
  title: "Total Business Management | 24/7 Customer Support Solutions",
  description:
    "Total Business Management (TBM) — The new standard in customer support. 24/7 live support, telecom services, technical assistance, and outsourcing solutions. 8+ years, 5,000+ partners across the US.",
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "Total Business Management | 24/7 Customer Support Solutions",
    description:
      "The new standard in customer support. 24/7 live support, telecom services, and outsourcing solutions across the United States.",
    url: BASE_URL,
    images: [{ url: "/tbm-logo.png", width: 1200, height: 630, alt: "Total Business Management" }],
  },
}

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Total Business Management - Home",
  url: BASE_URL,
  description:
    "Total Business Management provides 24/7 customer support, technical assistance, and telecom services across the United States.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE_URL }],
  },
  mainEntity: {
    "@type": "Organization",
    name: "Total Business Management LLC",
    telephone: "+1-972-900-0786",
    url: BASE_URL,
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Total Business Management offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Total Business Management offers 24/7 customer support, internet activation, cable connection services, home security, technical support, and bill pay services.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact Total Business Management?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can reach Total Business Management by calling +1 (972) 900-0786, emailing hr@totalbusinessmanagementllc.com, or visiting our office at 4425 West Airport Freeway, Irving, TX 75062.",
      },
    },
    {
      "@type": "Question",
      name: "Is Total Business Management available 24/7?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Total Business Management provides round-the-clock customer support services, 24 hours a day, 7 days a week, including holidays.",
      },
    },
    {
      "@type": "Question",
      name: "How many years of experience does TBM have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Total Business Management has over 8 years of experience in the customer support industry, serving 5,000+ business partners and operating across 3 countries.",
      },
    },
  ],
}

export default function Home() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CustomCursor />
      <Navbar />
      <main id="main-content" role="main">
        <Hero />
        <SectionBlend />
        <About />
        <ServicesMosaic />
        <WhyTbmOptimized />
        <PartnersMarquee />
        <ImpactOptimized />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
