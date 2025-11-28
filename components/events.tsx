"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Code2, Zap, Brain, Palette, Users, Layout } from "lucide-react"

const events = [
  {
    title: "RapidFivePitch",
    description: "3-minute rapid pitch format where participants present a compact idea or demo",
    icon: Zap,
    semester: "8th Semester Only",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Concept to Creation",
    description: "Poster presentation where students visualize and present a concept",
    icon: Palette,
    semester: "7th Semester Only",
    day: "Day 1 - Dec 12",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Code2App Championship",
    description: "App development competition showcasing innovative solutions",
    icon: Code2,
    day: "Day 2 - Dec 15",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Speed Programming",
    description: "C++ scenario-based voting challenge: solve problems and peers vote for best approach",
    icon: Brain,
    day: "Day 2 - Dec 15",
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "ThinkQuest",
    description: "IT quiz testing general IT knowledge and problem solving",
    icon: Users,
    day: "Day 2 - Dec 15",
    color: "from-pink-500 to-pink-600",
  },
  {
    title: "LabX Interior Innovation Contest",
    description: "Propose design improvements and suggestions for lab spaces",
    icon: Layout,
    day: "Day 2 - Dec 15",
    color: "from-cyan-500 to-cyan-600",
  },
]

export default function Events() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="events" ref={ref} className="py-20 md:py-32 px-4 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#022049] mb-4">Competitions</h2>
          <p className="text-lg text-gray-600">6 exciting events across 2 days</p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {events.map((event, i) => {
            const Icon = event.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div
                  className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${event.color} text-white mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#022049] mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                <div className="flex flex-wrap gap-2">
                  {event.semester && (
                    <span className="inline-block px-3 py-1 bg-[#0A3A7A]/10 text-[#0A3A7A] text-xs font-accent font-bold rounded-full">
                      {event.semester}
                    </span>
                  )}
                  {event.day && (
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-xs font-accent font-bold rounded-full">
                      {event.day}
                    </span>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
