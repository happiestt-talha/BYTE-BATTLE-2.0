"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import HeroParallax from "@/components/hero-parallax"
import About from "@/components/about-mystical"
import EventsCarousel from "@/components/events-carousel"
import GalleryShowcase from "@/components/gallery-carousel"
import RulesDownload from "@/components/rules-download"
import Register from "@/components/register"
import FAQ from "@/components/faq-mystical"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return (
    <main className="bg-cosmic-blue">
      <Header />
      <HeroParallax />
      <About />
      <EventsCarousel />
      <GalleryShowcase />
      <RulesDownload />
      <Register />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
