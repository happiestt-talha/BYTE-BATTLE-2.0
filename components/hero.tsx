"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const handleScroll = () => {
    const registerSection = document.querySelector("#register")
    registerSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-white pt-12 md:pt-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/futuristic-college-hackathon-banner-with-young-cod.jpg"
          alt="Byte Battle 2.0 Hero Background"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="text-center max-w-4xl">
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-[#0A3A7A]/80 backdrop-blur-sm rounded-full text-white font-accent text-sm font-bold">
              ⚡ Competition Season 2025
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight text-balance-custom"
          >
            BYTE BATTLE 2.0
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-2xl text-white/90 mb-8 font-light">
            The Ultimate Competitive Tech Experience
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleScroll}
              className="px-8 py-4 bg-[#0A3A7A] hover:bg-[#022049] text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Register Now
            </button>
            <a
              href="#events"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#events")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              View Events
            </a>
          </motion.div>

          {/* Event Dates */}
          <motion.div variants={itemVariants} className="mt-12 grid grid-cols-2 gap-4 md:gap-8 max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <div className="text-sm font-accent text-white/70 mb-2">Day 1</div>
              <div className="font-bold text-white">December 12</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <div className="text-sm font-accent text-white/70 mb-2">Day 2</div>
              <div className="font-bold text-white">December 15</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-white" />
        </motion.div>
      </div>
    </section>
  )
}
