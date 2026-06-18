import type React from "react"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

const BASE_URL = "https://netinyourarea.github.io/TBM"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Total Business Management | 24/7 Customer Support Solutions",
    template: "%s | Total Business Management",
  },
  description:
    "Total Business Management (TBM) — Premium 24/7 customer support, technical assistance, telecom services, and outsourcing solutions. Serving businesses across the United States with 8+ years of experience.",
  keywords: [
    "customer support outsourcing",
    "24/7 call center",
    "telecom support services",
    "technical support outsourcing",
    "customer experience solutions",
    "internet activation support",
    "home security monitoring",
    "bill pay services",
    "Irving TX call center",
    "Total Business Management",
    "TBM LLC",
  ],
  authors: [{ name: "Total Business Management LLC" }],
  creator: "Total Business Management LLC",
  publisher: "Total Business Management LLC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Total Business Management",
    title: "Total Business Management | 24/7 Customer Support Solutions",
    description:
      "Premium 24/7 customer support, technical assistance, and telecom services. 8+ years of experience serving 5,000+ enterprise partners across the United States.",
    images: [
      {
        url: "/tbm-logo.png",
        width: 1200,
        height: 630,
        alt: "Total Business Management - 24/7 Customer Support Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Total Business Management | 24/7 Customer Support",
    description:
      "Premium 24/7 customer support & telecom services. 8+ years, 5,000+ enterprise partners across the US.",
    images: ["/tbm-logo.png"],
  },
  icons: {
    icon: [
      { url: "/tbm-logo.png", type: "image/png" },
    ],
    apple: "/tbm-logo.png",
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    // google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_ID",
  },
}

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Total Business Management LLC",
  alternateName: "TBM",
  url: BASE_URL,
  logo: `${BASE_URL}/tbm-logo.png`,
  description:
    "Total Business Management provides 24/7 customer support, technical assistance, telecom services, and outsourcing solutions across the United States.",
  foundingDate: "2016",
  numberOfEmployees: { "@type": "QuantitativeValue", value: "50-200" },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "4425 West Airport Freeway",
      addressLocality: "Irving",
      addressRegion: "TX",
      postalCode: "75062",
      addressCountry: "US",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-972-900-0786",
      contactType: "customer service",
      availableLanguage: ["English"],
      hoursAvailable: "Mo-Su 00:00-23:59",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/total-business-management-llc",
    "https://sanuproy216.wixsite.com/total-business-manag",
  ],
  email: "hr@totalbusinessmanagementllc.com",
  telephone: "+1-972-900-0786",
  areaServed: ["United States", "India"],
  serviceType: [
    "Customer Support Outsourcing",
    "Technical Support",
    "Telecom Services",
    "Internet Activation",
    "Home Security",
    "Bill Pay Services",
  ],
}

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Total Business Management LLC",
  image: `${BASE_URL}/tbm-logo.png`,
  "@id": BASE_URL,
  url: BASE_URL,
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
  geo: {
    "@type": "GeoCoordinates",
    latitude: 32.8673,
    longitude: -97.0089,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "USD",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${geistMono.variable}`}>
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        {/* Google Tag Manager — replace GTM-XXXXXXX with your real ID */}
        {/* <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');` }} /> */}
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        {/* GTM noscript — replace GTM-XXXXXXX with your real ID */}
        {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{display:"none",visibility:"hidden"}}></iframe></noscript> */}

        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
