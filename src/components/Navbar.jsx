import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon } from "lucide-react"
import { useTheme } from "./ThemeProvider"
import Button from "./Button"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const { theme, toggleTheme, accentColor } = useTheme()

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ]

  // Track scroll position to set active section link highlight
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180 // offset height for top triggers

      // Iterate through links and check bounds
      for (const link of navLinks) {
        const id = link.href.substring(1)
        const element = document.getElementById(id)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    // Run once initially
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const activeColorClass =
    accentColor === "purple" ? "text-purple-600 dark:text-purple-400" : "text-blue-600 dark:text-blue-400"

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-50 glass rounded-full px-6 py-3.5 flex items-center justify-between shadow-apple-glass border border-white/5">
      <div className="flex items-center">
        <a
          href="#"
          className="text-sm font-black tracking-widest bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent font-display"
        >
          DKP.DESIGN
        </a>
      </div>

      {/* Desktop Menu - highlights active element based on scroll */}
      <div className="hidden lg:flex items-center space-x-6 font-sans">
        {navLinks.map((link) => {
          const id = link.href.substring(1)
          const isActive = activeSection === id
          return (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                isActive ? activeColorClass : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {link.name}
              {isActive && (
                <motion.span
                  layoutId="activeNavLine"
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full ${
                    accentColor === "purple" ? "bg-purple-500" : "bg-blue-500"
                  }`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          )
        })}
      </div>

      {/* Action panel triggers */}
      <div className="flex items-center gap-3">
        {/* Morphing Theme Toggle Trigger */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-black/5 hover:text-black dark:hover:bg-white/5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer relative overflow-hidden"
          title="Toggle Theme Mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={theme}
              initial={{ y: -20, rotate: -45, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: 20, rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </motion.div>
          </AnimatePresence>
        </button>

        <a href="#contact" className="hidden sm:inline-block">
          <Button variant="primary" size="sm">
            Contact
          </Button>
        </a>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white focus:outline-none"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-16 left-0 right-0 glass rounded-3xl p-6 flex flex-col gap-4 shadow-apple-glass lg:hidden"
          >
            {navLinks.map((link) => {
              const id = link.href.substring(1)
              const isActive = activeSection === id
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-sm font-semibold uppercase tracking-wider ${
                    isActive ? activeColorClass : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block pt-2"
            >
              <Button variant="primary" size="md" className="w-full">
                Contact
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
