"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Star, Zap } from "lucide-react"

export default function AboutMystical() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-cosmic-blue to-purple-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-300">
              About the Mystique
            </h2>
          </div>
          <p className="text-lg text-purple-100/70 leading-relaxed mb-6">
            Byte Battle 2.0 transcends traditional hackathons. It's an immersive journey where technology and creativity
            converge in a mystical realm of innovation. Students unite to showcase their prowess across coding, design,
            and visionary thinking.
          </p>
          <p className="text-lg text-purple-100/70 leading-relaxed">
            This exclusive two-day experience at XYZ Engineering College brings together the brightest minds to compete,
            collaborate, and create magical solutions that push the boundaries of what's possible.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-12"
        >
          {[
            { number: "6+", label: "Mystical Competitions", icon: Zap },
            { number: "300+", label: "Brilliant Participants", icon: Star },
            { number: "2", label: "Enchanted Days", icon: Sparkles },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-8 rounded-xl border border-purple-400/30 glow-purple hover:border-purple-300/50 transition-all"
              >
                <Icon className="w-8 h-8 text-purple-400 mb-4" />
                <div className="font-bebas text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-2">
                  {stat.number}
                </div>
                <div className="text-purple-100/70 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
