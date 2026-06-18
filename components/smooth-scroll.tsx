"use client"

import { ReactLenis } from "lenis/react"
import type { ReactNode } from "react"

export function SmoothScroll({ children }: { children: ReactNode }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  
  return (
    <ReactLenis root options={{ 
      lerp: 0.08, 
      duration: isMobile ? 0.8 : 1.2, 
      smoothWheel: !isMobile,
      wheelMultiplier: 0.8
    }}>
      {children}
    </ReactLenis>
  )
}
