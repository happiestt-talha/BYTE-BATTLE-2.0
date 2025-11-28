"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ChevronDown } from "lucide-react"

export default function HeroParallax() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  }

  const handleScroll = () => {
    document.querySelector("#register")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-cosmic-blue via-purple-900/40 to-cosmic-blue"
    >
      {/* Animated mystical background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-cosmic-blue opacity-60" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4">
        <motion.div
          style={{ y: textY }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-block px-6 py-3 bg-purple-500/20 backdrop-blur-md rounded-full text-purple-200 font-accent text-sm font-bold border border-purple-400/30">
              ✨ Mystical Tech Experience 2025
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-6xl md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 mb-6 tracking-tight text-balance-custom"
          >
            BYTE BATTLE 2.0
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-purple-100/80 mb-10 font-light leading-relaxed"
          >
            Where Innovation Meets Magic: A Transcendent Competitive Tech Experience
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleScroll}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 backdrop-blur-sm"
            >
              Register Now
            </button>
            <a
              href="#events"
              className="px-8 py-4 border-2 border-purple-400/50 text-purple-200 font-bold rounded-lg hover:bg-purple-500/10 hover:border-purple-300 transition-all duration-300 backdrop-blur-sm"
            >
              View Competitions
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 grid grid-cols-2 gap-4 md:gap-8 max-w-md mx-auto">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-purple-400/20 glow-purple">
              <div className="text-xs font-accent text-purple-300/60 mb-2 uppercase tracking-wider">Day 1</div>
              <div className="font-bebas text-2xl text-purple-200">December 12</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-teal-400/20 glow-teal">
              <div className="text-xs font-accent text-teal-300/60 mb-2 uppercase tracking-wider">Day 2</div>
              <div className="font-bebas text-2xl text-teal-200">December 15</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <ChevronDown className="w-8 h-8 text-purple-300/60 animate-pulse" />
        </motion.div>
      </div>
    </section>
  )
}
