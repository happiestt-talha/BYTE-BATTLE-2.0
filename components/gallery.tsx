"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { useState } from "react"

const galleryImages = [
  {
    src: "/close-up-hands-typing-on-laptop-with-glowing-blue-.jpg",
    alt: "Close-up coding",
    title: "Intense Coding Sessions",
  },
  {
    src: "/students-presenting-creative-poster-with-blueprint.jpg",
    alt: "Poster presentation",
    title: "Creative Presentations",
  },
  {
    src: "/small-team-debugging-on-tablet-and-laptop-collabor.jpg",
    alt: "Team collaboration",
    title: "Team Collaboration",
  },
  {
    src: "/futuristic-college-hackathon-banner-dynamic-group-.jpg",
    alt: "Event atmosphere",
    title: "Event Atmosphere",
  },
]

export default function Gallery() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="gallery" ref={ref} className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#022049] mb-4">Gallery</h2>
          <p className="text-lg text-gray-600">Moments from past events</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {galleryImages.map((image, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(i)}
              className="relative cursor-pointer rounded-lg overflow-hidden group h-64 md:h-72"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:brightness-75 transition-all duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-medium">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
