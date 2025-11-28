"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "Who can participate?",
    answer:
      "All LGU students from IT department are eligible. Participants from both 7th and 8th semesters can compete in events designated for their semester, while some events are open to all.",
  },
  {
    question: "What is the team size?",
    answer: "Team size is 4 members for ThinkQuest. You can register as an individual for rest of the competitions.",
  },
  {
    question: "When does registration close?",
    answer:
      "Registration closes on December 10, 2025 at 11:59 PM. Early registration is recommended due to limited slots in each event.",
  },
  {
    question: "Are there prizes?",
    answer:
      "Yes! Top performers in each event will receive certificates, cash prizes, and recognition. Details will be shared at the event kick-off.",
  },
  {
    question: "What should I bring?",
    answer: "Bring your laptop, valid University ID, and enthusiasm! We'll take care of the rest.",
  },
  {
    question: "How do I get more information?",
    answer:
      "Contact the Tech-Titans IT Society at techtitans@it.lgu.edu.pk or visit the Department of Information Technology office. WhatsApp: +92-323-4003815 & +92-327-5375017",
  },
]

export default function FAQMystical() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="faq" ref={ref} className="py-20 md:py-32 px-4 bg-cosmic-blue relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-300 mb-4 flex items-center gap-3">
            <HelpCircle size={40} className="text-purple-400" />
            Mystical FAQ
          </h2>
          <p className="text-lg text-purple-100/70">Everything you need to know about Byte Battle 2.0</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="border border-purple-400/30 rounded-xl overflow-hidden hover:border-purple-300/60 transition-all glow-purple"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-purple-600/10 to-pink-600/10 hover:from-purple-600/20 hover:to-pink-600/20 transition-all"
              >
                <span className="font-bold text-lg text-purple-100 text-left">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-purple-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6 bg-purple-900/20 text-purple-100/70 border-t border-purple-400/20"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
