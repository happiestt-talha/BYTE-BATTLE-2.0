"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Download, BookOpen, ExternalLink } from "lucide-react"

export default function RulesDownload() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })

  return (
    <section
      ref={ref}
      id="rules"
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-cosmic-blue to-purple-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <BookOpen className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-300 mb-4">
            Event Rulebook
          </h2>
          <p className="text-lg text-purple-100/70">Download the complete rules and guidelines for all competitions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-8 md:p-12 rounded-2xl border border-purple-400/30 glow-purple"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-purple-100 mb-2">
                Byte Battle 2.0 Rules Book
              </h3>
              <p className="text-purple-100/70">
                Complete competition guidelines, eligibility criteria, and judging rubrics
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a
                href="https://drive.google.com/drive/folders/YOUR-GOOGLE-DRIVE-ID"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 whitespace-nowrap"
              >
                <Download size={20} />
                Download PDF
              </a>
              <a
                href="https://drive.google.com/drive/folders/YOUR-GOOGLE-DRIVE-ID"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-purple-400/50 text-purple-200 font-bold rounded-lg hover:bg-purple-500/10 hover:border-purple-300 transition-all duration-300 whitespace-nowrap"
              >
                <ExternalLink size={20} />
                Open in Drive
              </a>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-purple-100/50 text-sm mt-6"
        >
          Note: Replace the Google Drive link with your actual Rules Book document link
        </motion.p>
      </div>
    </section>
  )
}
