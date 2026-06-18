import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutHeroRedesigned } from "@/components/about-hero-redesigned"
import { MissionVision } from "@/components/mission-vision"
import { TimelineSection } from "@/components/timeline-section"
import { WhyChooseTBM } from "@/components/why-choose-tbm"
import { ImpactRedesigned } from "@/components/impact-redesigned"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SectionBlend } from "@/components/section-blend"

const BASE_URL = "https://netinyourarea.github.io/TBM"

export const metadata: Metadata = {
  title: "About Total Business Management | Our Story & Mission",
  description:
    "Learn about Total Business Management's 8+ year journey, core values, mission to deliver exceptional customer support, and our team of experts serving businesses across the United States and India.",
  keywords: [
    "Total Business Management story",
    "TBM LLC Irving Texas",
    "customer support company about",
    "outsourcing company history",
    "call center company values",
  ],
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About Total Business Management | Our Story & Mission",
    description:
      "8+ years of delivering world-class customer support. Learn about our team, mission, and commitment to enterprise excellence.",
    url: `${BASE_URL}/about`,
    images: [{ url: "/about-hero.png", width: 1200, height: 630, alt: "About Total Business Management" }],
  },
}

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Total Business Management",
  url: `${BASE_URL}/about`,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${BASE_URL}/about` },
    ],
  },
  description:
    "Total Business Management has been delivering exceptional customer support services since 2016, with operations in the United States and India.",
  mainEntity: {
    "@type": "Organization",
    name: "Total Business Management LLC",
    foundingDate: "2016",
    numberOfEmployees: { "@type": "QuantitativeValue", value: "50-200" },
    areaServed: ["United States", "India"],
  },
}

export default function AboutPage() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <CustomCursor />
      <Navbar />
      <main id="main-content" role="main">
        <AboutHeroRedesigned />
        <SectionBlend />
        <MissionVision />
        <SectionBlend />
        <TimelineSection />
        <SectionBlend />
        <WhyChooseTBM />
        <SectionBlend />
        <ImpactRedesigned />
        <SectionBlend />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
