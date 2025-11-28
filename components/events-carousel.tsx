"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Code2, Zap, Brain, Palette, Users, Layout } from "lucide-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const events = [
  {
    title: "RapidFivePitch",
    description: "3-minute rapid pitch format where participants present a compact idea or demo",
    icon: Zap,
    image: "/images/rapid-fire-pitch.jpg",
    semester: "8th Semester Only",
    gradient: "from-purple-600/40 to-pink-600/40",
  },
  {
    title: "Concept to Creation",
    description: "Poster presentation where students visualize and present a concept",
    icon: Palette,
    image: "/images/poster-championship.jpg",
    semester: "7th Semester Only",
    day: "Day 1 - Dec 12",
    gradient: "from-purple-600/40 to-blue-600/40",
  },
  {
    title: "Code2App Championship",
    description: "App development competition showcasing innovative solutions",
    icon: Code2,
    image: "/images/code2app-championship.jpg",
    day: "Day 2 - Dec 15",
    gradient: "from-teal-600/40 to-blue-600/40",
  },
  {
    title: "Speed Programming",
    description: "C++ scenario-based voting challenge: solve problems and peers vote for best approach",
    icon: Brain,
    image: "/images/speed-programming.jpg",
    day: "Day 2 - Dec 15",
    gradient: "from-pink-600/40 to-purple-600/40",
  },
  {
    title: "ThinkQuest",
    description: "IT quiz testing general IT knowledge and problem solving",
    icon: Users,
    image: "/images/thinkquest-quiz.jpg",
    day: "Day 2 - Dec 15",
    gradient: "from-purple-600/40 to-teal-600/40",
  },
  {
    title: "LabX Interior Innovation",
    description: "Propose design improvements and suggestions for lab spaces",
    icon: Layout,
    image: "/images/labx-interior-innovation.jpg",
    day: "Day 2 - Dec 15",
    gradient: "from-blue-600/40 to-teal-600/40",
  },
]

export default function EventsCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => (prev + newDirection + events.length) % events.length)
  }

  return (
    <section
      ref={ref}
      id="events"
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-purple-900/20 to-cosmic-blue relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-to-r from-purple-300 to-pink-300 mb-4 text-purple-200">
            Competitions
          </h2>
          <p className="text-lg text-purple-100/70">6 exciting events across 2 mystical days</p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => {
            const Icon = event.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={`bg-gradient-to-br ${event.gradient} p-6 rounded-xl border border-purple-400/30 glow-purple hover:border-purple-300/60 transition-all duration-300 group overflow-hidden relative`}
              >
                <div className="absolute inset-0 opacity-20">
                  <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-cosmic-blue/40 to-cosmic-blue/80" />

                <div className="relative z-10">
                  <div className="inline-flex p-3 rounded-lg bg-purple-500/30 text-purple-300 mb-4 group-hover:scale-110 group-hover:bg-pink-500/30 group-hover:text-pink-300 transition-all">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-purple-100 mb-2">{event.title}</h3>
                  <p className="text-purple-100/70 text-sm mb-4">{event.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {event.semester && (
                      <span className="inline-block px-3 py-1 bg-purple-500/30 text-purple-200 text-xs font-accent font-bold rounded-full border border-purple-400/40">
                        {event.semester}
                      </span>
                    )}
                    {event.day && (
                      <span className="inline-block px-3 py-1 bg-teal-500/30 text-teal-200 text-xs font-accent font-bold rounded-full border border-teal-400/40">
                        {event.day}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
            >
              {(() => {
                const event = events[currentIndex]
                const Icon = event.icon
                return (
                  <div
                    className={`bg-gradient-to-br ${event.gradient} p-8 rounded-xl border border-purple-400/30 glow-purple relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 opacity-20">
                      <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cosmic-blue/40 to-cosmic-blue/80" />

                    <div className="relative z-10">
                      <div className="inline-flex p-4 rounded-lg bg-purple-500/30 text-purple-300 mb-6">
                        <Icon size={32} />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-purple-100 mb-3">{event.title}</h3>
                      <p className="text-purple-100/70 text-base mb-6">{event.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {event.semester && (
                          <span className="inline-block px-3 py-1 bg-purple-500/30 text-purple-200 text-xs font-accent font-bold rounded-full">
                            {event.semester}
                          </span>
                        )}
                        {event.day && (
                          <span className="inline-block px-3 py-1 bg-teal-500/30 text-teal-200 text-xs font-accent font-bold rounded-full">
                            {event.day}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-40 p-2 rounded-full bg-purple-500/40 hover:bg-purple-500/60 text-purple-200 transition-all"
            aria-label="Previous event"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-40 p-2 rounded-full bg-purple-500/40 hover:bg-purple-500/60 text-purple-200 transition-all"
            aria-label="Next event"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {events.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1)
                  setCurrentIndex(i)
                }}
                className={`h-2 rounded-full transition-all ${
                  i === currentIndex ? "bg-purple-400 w-6" : "bg-purple-600/40 w-2"
                }`}
                aria-label={`Go to event ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
