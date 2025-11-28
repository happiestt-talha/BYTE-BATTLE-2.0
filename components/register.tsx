"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, CheckCircle } from "lucide-react"

export default function Register() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })

  return (
    <section
      id="register"
      ref={ref}
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-cosmic-blue to-purple-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-300 mb-4">
            Join the Mystique
          </h2>
          <p className="text-lg text-purple-100/70">
            Limited enchanted slots available. Register now to secure your place!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl border border-purple-400/30 p-8 md:p-12 glow-purple mb-8"
        >
          <div className="mb-8">
            <h3 className="font-bold text-xl md:text-2xl text-purple-100 mb-6 flex items-center gap-2">
              <CheckCircle size={24} className="text-teal-400" />
              Eligibility & Guidelines
            </h3>
            <ul className="space-y-3 text-purple-100/70">
              <li className="flex items-start gap-3">
                <span className="text-teal-400 mt-1 flex-shrink-0">✓</span>
                <span>Open to all LGU IT department students</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-teal-400 mt-1 flex-shrink-0">✓</span>
                <span>Participants may register for only one competitive event, as cross-event participation is not allowed.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-teal-400 mt-1 flex-shrink-0">✓</span>
                <span>Students must present their university ID card at the event check-in desk.</span>
              </li>
              
            </ul>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent my-8" />

          <div>
            <h3 className="font-bold text-xl md:text-2xl text-purple-100 mb-6">Registration Form</h3>
            <p className="text-purple-100/70 text-base mb-6">
              Fill out the form below to register for Byte Battle 2.0. Your registration will be reviewed within 24
              hours.
            </p>
            <div className="bg-purple-900/40 rounded-xl p-6 mb-6 border border-purple-400/20">
              <iframe
                title="Byte Battle 2.0 Registration Form"
                src="https://docs.google.com/forms/d/e/1FAIpQLSdq3K8e21XMvTAL4wXqtfw9rrKXsDuxRHueAGi_qu2CQwUshA/viewform?embedded=true"
                width="100%"
                height="600"
                className="rounded-lg"
                style={{ border: "none", background: "transparent" }}
              >
                Loading form...
              </iframe>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdq3K8e21XMvTAL4wXqtfw9rrKXsDuxRHueAGi_qu2CQwUshA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50"
              >
                Open Form in New Tab <ExternalLink size={16} />
              </a>
              <a
                href="mailto:techtitans@it.lgu.edu.pk"
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-purple-400/50 text-purple-200 font-bold rounded-lg hover:bg-purple-500/10 hover:border-purple-300 transition-all duration-300"
              >
                Contact Support
              </a>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-purple-100/50 text-sm"
        >
          Have questions?{" "}
          <a
            href="mailto:techtitans@it.lgu.edu.pk"
            className="text-purple-300 font-semibold hover:text-pink-300 transition-colors"
          >
            techtitans@it.lgu.edu.pk
          </a>
        </motion.p>
      </div>
    </section>
  )
}
