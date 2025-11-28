"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#022049] mb-6">About the Event</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Byte Battle 2.0 is the premier competitive tech event bringing together talented students from across XYZ
            Engineering College. This two-day extravaganza showcases the best in coding, app development, design
            thinking, and tech innovation.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Whether you're a seasoned developer, creative designer, or aspiring tech enthusiast, there's a competition
            tailored for you. Compete, collaborate, and showcase your skills in front of industry professionals and
            fellow tech enthusiasts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-12"
        >
          {[
            { number: "6+", label: "Competitions" },
            { number: "300+", label: "Participants" },
            { number: "2", label: "Days" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-[#022049]/5 to-[#0A3A7A]/5 p-8 rounded-xl border border-[#0A3A7A]/20"
            >
              <div className="font-bebas text-4xl text-[#0A3A7A] mb-2">{stat.number}</div>
              <div className="text-gray-700 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
