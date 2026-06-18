import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ContactHero } from '@/components/contact-hero'
import { ContactInfo } from '@/components/contact-info'
import { ContactForm } from '@/components/contact-form'
import { CustomCursor } from '@/components/custom-cursor'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SectionBlend } from '@/components/section-blend'

export const metadata: Metadata = {
  title: 'Contact Total Business Management | Get in Touch',
  description: 'Contact Total Business Management for customer support, partnerships, and inquiries. Our team is here to help with any questions.',
}

export default function ContactPage() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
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
