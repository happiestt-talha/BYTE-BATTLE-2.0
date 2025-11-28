"use client"

import { motion } from "framer-motion"
import { Mail, Sparkles } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-cosmic-blue to-black/40 text-purple-100 py-12 md:py-16 border-t border-purple-400/20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-purple-400/20">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={24} className="text-purple-400" />
                <div className="font-bebas text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-300">
                  BYTE<span className="text-gold-accent">.</span>
                </div>
              </div>
              <p className="text-purple-100/60 text-sm">
                The ultimate competitive tech experience where innovation meets magic
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-4 text-purple-300">Quick Links</h3>
              <ul className="space-y-2 text-sm text-purple-100/60">
                <li>
                  <a href="#home" className="hover:text-pink-300 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#events" className="hover:text-pink-300 transition-colors">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#rules" className="hover:text-pink-300 transition-colors">
                    Rules
                  </a>
                </li>
                <li>
                  <a href="#register" className="hover:text-pink-300 transition-colors">
                    Register
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold mb-4 text-purple-300">Contact Us</h3>
              <a
                href="mailto:techtitans@it.lgu.edu.pk"
                className="flex items-center gap-2 text-sm text-purple-100/60 hover:text-pink-300 transition-colors mb-3"
              >
                <Mail size={16} />
                techtitans@it.lgu.edu.pk
              </a>
              <p className="text-sm text-purple-100/60">Tech-Titans IT Society</p>
              <p className="text-sm text-purple-100/60 mt-2">LGU, Lahore</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-purple-100/40">
              © {currentYear} Byte Battle 2.0. All rights reserved. | Organized by Tech-Titans IT Society
            </p>
            <div className="text-sm text-purple-100/40 space-y-1">
              <p>
                Designed with <span className="text-pink-400">✨</span> by{" "}
                <a
                  href="https://v0.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-300 hover:text-pink-300 transition-colors"
                >
                  v0.dev
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
