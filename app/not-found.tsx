import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found | Total Business Management",
  description: "The page you're looking for doesn't exist. Return to Total Business Management's homepage.",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center px-6" role="main">
      <div className="text-center max-w-lg">
        <p className="font-mono text-xs tracking-[0.3em] text-white/30 mb-6">404 — PAGE NOT FOUND</p>
        <h1 className="font-sans text-7xl md:text-9xl font-light text-white/10 mb-4 leading-none">404</h1>
        <h2 className="font-sans text-2xl md:text-3xl font-light text-white mb-4">
          This page doesn't exist
        </h2>
        <p className="font-mono text-xs tracking-wider text-white/40 leading-relaxed mb-10">
          The page you're looking for may have been moved, deleted, or never existed. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#2563eb] text-white font-mono text-xs tracking-widest rounded-full hover:bg-[#1d4ed8] transition-colors duration-300"
            aria-label="Return to homepage"
          >
            GO HOME
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 border border-white/15 text-white/60 font-mono text-xs tracking-widest rounded-full hover:border-white/30 hover:text-white transition-all duration-300"
            aria-label="Go to contact page"
          >
            CONTACT US
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-white/8">
          <p className="font-mono text-[10px] tracking-widest text-white/20 mb-4">QUICK LINKS</p>
          <nav aria-label="Quick navigation links" className="flex gap-6 justify-center">
            {[
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-xs tracking-wider text-white/30 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  )
}
