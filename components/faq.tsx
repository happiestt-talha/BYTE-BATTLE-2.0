"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Who can participate?",
    answer:
      "All LGU students from IT department are eligible. Participants from both 7th and 8th semesters can compete in events designated for their semester, while some events are open to all.",
  },
  {
    question: "What is the team size?",
    answer:
      "Team size is 4 members for ThinkQuest. You can register as an individual for rest of the comptetions",
  },
  {
    question: "When does registration close?",
    answer:
      "Registration closes on December 10, 2025 at 11:59 PM. Early registration is recommended due to limited slots in each event.",
  },
  {
    question: "Are there prizes?",
    answer:
      "Yes! Top performers in each event will receive certificates,cash prizes, and recognition. Details will be shared at the event kick-off.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, valid University ID, and enthusiasm!. We'll take care of the rest.",
  },
  {
    question: "How do I get more information?",
    answer:
      "Contact the Tech-Titans IT Society at techtitans@it.lgu.edu.pk or visit the Department of Information Technology office. You can whatsapp us at +92-323-4003815 & +92 327 5375017",
  },
]

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section id="faq" ref={ref} className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#022049] mb-4">FAQ & Rules</h2>
          <p className="text-lg text-gray-600">Everything you need to know</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-[#0A3A7A] transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-lg text-[#022049] text-left">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-[#0A3A7A] flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-6 bg-slate-50 text-gray-700"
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
