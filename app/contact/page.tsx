import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactInfo } from "@/components/contact-info"
import { ContactForm } from "@/components/contact-form"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SectionBlend } from "@/components/section-blend"

const BASE_URL = "https://netinyourarea.github.io/TBM"

export const metadata: Metadata = {
  title: "Contact Total Business Management | Get in Touch",
  description:
    "Contact Total Business Management for customer support services, partnerships, and inquiries. Call +1 (972) 900-0786 or email hr@totalbusinessmanagementllc.com. Office in Irving, TX 75062.",
  keywords: [
    "contact Total Business Management",
    "TBM phone number",
    "customer support contact",
    "Irving TX call center contact",
    "outsourcing inquiry",
  ],
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact Total Business Management | Get in Touch",
    description:
      "Reach our team at +1 (972) 900-0786 or hr@totalbusinessmanagementllc.com. Office at 4425 West Airport Freeway, Irving, TX 75062.",
    url: `${BASE_URL}/contact`,
    images: [{ url: "/tbm-logo.png", width: 1200, height: 630, alt: "Contact Total Business Management" }],
  },
}

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Total Business Management",
  url: `${BASE_URL}/contact`,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${BASE_URL}/contact` },
    ],
  },
  mainEntity: {
    "@type": "Organization",
    name: "Total Business Management LLC",
    telephone: "+1-972-900-0786",
    email: "hr@totalbusinessmanagementllc.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4425 West Airport Freeway",
      addressLocality: "Irving",
      addressRegion: "TX",
      postalCode: "75062",
      addressCountry: "US",
    },
  },
}

export default function ContactPage() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <CustomCursor />
      <Navbar />
      <main id="main-content" role="main">
        <ContactHero />
        <SectionBlend />
        <ContactInfo />
        <SectionBlend />
        <ContactForm />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
