import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ServicesHero } from '@/components/services-hero'
import { ServicesFeatures } from '@/components/services-features'
import { ServicesList } from '@/components/services-list'
import { CustomCursor } from '@/components/custom-cursor'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SectionBlend } from '@/components/section-blend'

export const metadata: Metadata = {
  title: 'Services | TBM - Customer Support Solutions',
  description: 'Comprehensive customer support services including technical support, billing assistance, internet activation, and home security solutions.',
}

export default function ServicesPage() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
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
