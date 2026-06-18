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

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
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
