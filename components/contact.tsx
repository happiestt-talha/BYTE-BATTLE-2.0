"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, MapPin, MessageCircle } from "lucide-react"

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { triggerOnce: true, amount: 0.3 })

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "techtitans@it.lgu.edu.pk",
      link: "mailto:techtitans@it.lgu.edu.pk",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Department of Information Technology\nLahore Garrison University",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+92-323-4003815 & +92-327-5375017",
    },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-purple-900/20 to-cosmic-blue relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-teal-300 mb-4">
            Connect with Us
          </h2>
          <p className="text-lg text-purple-100/70">Have questions? Reach out to the Tech-Titans IT Society</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {contactInfo.map((info, i) => {
            const Icon = info.icon
            return (
              <motion.div
                key={i}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-400/30 rounded-xl p-8 text-center glow-purple hover:border-purple-300/60 transition-all"
              >
                <div className="inline-flex p-4 bg-purple-500/30 rounded-full mb-4 text-purple-300 hover:bg-pink-500/30 hover:text-pink-300 transition-all">
                  <Icon size={32} />
                </div>
                <h3 className="font-bold text-lg text-purple-100 mb-2">{info.label}</h3>
                {info.link ? (
                  <a href={info.link} className="text-purple-100/70 hover:text-pink-300 transition-colors break-all">
                    {info.value}
                  </a>
                ) : (
                  <p className="text-purple-100/70 whitespace-pre-line">{info.value}</p>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
