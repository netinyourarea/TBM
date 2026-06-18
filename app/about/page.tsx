import { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AboutHeroRedesigned } from '@/components/about-hero-redesigned'
import { MissionVision } from '@/components/mission-vision'
import { TimelineSection } from '@/components/timeline-section'
import { WhyChooseTBM } from '@/components/why-choose-tbm'
import { ImpactRedesigned } from '@/components/impact-redesigned'
import { CustomCursor } from '@/components/custom-cursor'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SectionBlend } from '@/components/section-blend'

export const metadata: Metadata = {
  title: 'About TBM | Our Story & Mission',
  description: 'Learn about TBM\'s journey, core values, and commitment to delivering exceptional customer support and telecommunications services.',
}

export default function AboutPage() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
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
