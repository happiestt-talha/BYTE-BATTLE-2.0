"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { AnimatePresence } from "framer-motion"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Rules", href: "#rules" },
  { label: "Register", href: "#register" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

export default function Header() {
  const [isSticky, setIsSticky] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSticky
            ? "bg-gradient-to-r from-cosmic-blue/95 to-purple-900/95 backdrop-blur-md shadow-lg shadow-purple-500/20 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="#home" className="flex items-center gap-2 group">
            <div
              className={`font-bebas text-2xl md:text-3xl font-bold transition-colors bg-clip-text text-transparent bg-gradient-to-r ${
                isSticky ? "from-purple-300 to-pink-300" : "from-purple-200 to-pink-200"
              }`}
            >
              BYTE<span className="text-gold-accent">.</span>
            </div>
            <span
              className={`text-xs font-accent font-bold transition-colors ${
                isSticky ? "text-purple-300" : "text-purple-200"
              }`}
            >
              BATTLE
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.querySelector(link.href)
                  element?.scrollIntoView({ behavior: "smooth" })
                }}
                className={`text-sm font-medium transition-all hover:text-purple-300 ${
                  isSticky ? "text-purple-100 hover:text-pink-300" : "text-purple-100 hover:text-pink-300"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden transition-colors ${isSticky ? "text-purple-200" : "text-purple-100"}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-gradient-to-b from-purple-900/90 to-cosmic-blue/90 backdrop-blur-md border-t border-purple-400/20"
            >
              <nav className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const element = document.querySelector(link.href)
                      element?.scrollIntoView({ behavior: "smooth" })
                      setIsMobileMenuOpen(false)
                    }}
                    className="text-purple-100 font-medium py-2 hover:text-pink-300 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer */}
      <div className="h-20 md:h-24" />
    </>
  )
}
