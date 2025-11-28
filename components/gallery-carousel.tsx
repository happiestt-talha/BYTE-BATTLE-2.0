"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const galleryImages = [
  {
    id: 1,
    src: "/images/gallery-1-hackathon.jpg",
    alt: "Byte Battle competition floor with team working on innovative projects",
  },
  {
    id: 2,
    src: "/images/gallery-2-collaboration.jpg",
    alt: "Teams collaborating on innovative coding projects",
  },
  {
    id: 3,
    src: "/images/gallery-3-awards.jpg",
    alt: "Award ceremony with winners celebrating their achievements",
  },
  {
    id: 4,
    src: "/images/byte-battle-main.jpg",
    alt: "Byte Battle 2.0 main promotional poster",
  },
]

export default function GalleryCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section ref={ref} id="gallery" className="py-20 md:py-32 px-4 bg-cosmic-blue relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-teal-300 mb-4">
            Moments of Magic
          </h2>
          <p className="text-lg text-purple-100/70">Experience the enchantment of Byte Battle</p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden border border-purple-400/30 glow-purple">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: idx === currentIndex ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic-blue via-transparent to-transparent" />
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-purple-500/40 hover:bg-purple-500/70 text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-purple-500/40 hover:bg-purple-500/70 text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? "bg-purple-400 w-6" : "bg-white/30 w-2 hover:bg-white/60"
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
