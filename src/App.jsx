import React, { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import Lenis from "lenis"

// Helper / Global components
import { ThemeProvider, useTheme } from "./components/ThemeProvider"
import Loader from "./components/Loader"

// Section layouts
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Timeline from "./components/Timeline"
import Certificates from "./components/Certificates"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function MainAppContent() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const { toggleTheme } = useTheme()

  // Initialize Lenis smooth scroll easing after loader finishes
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth easeOutExpo
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  // Track overall scroll progress for top bar indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll)
      }
    }
    window.addEventListener("scroll", handleScroll)
    // Run once initially
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Register premium keyboard shortcuts (T, H, C)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Prevent hijacking native keystrokes inside form input environments
      const activeEl = document.activeElement
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.contentEditable === "true")
      ) {
        return
      }

      const key = e.key.toLowerCase()
      if (key === "t") {
        e.preventDefault()
        toggleTheme()
      } else if (key === "h") {
        e.preventDefault()
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })
      } else if (key === "c") {
        e.preventDefault()
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleTheme])

  return (
    <div className="min-h-screen bg-apple-black text-white antialiased transition-colors duration-500">
      {/* Dynamic Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-purple-500 to-blue-500 z-[99999]"
        style={{
          transform: `scaleX(${scrollProgress})`,
          transformOrigin: "left",
        }}
      />

      {/* Floating Scroll Percentage Indicator */}
      <div className="fixed top-3 right-18 z-[99999] px-2 py-0.5 rounded-md glass border border-white/5 text-[9px] font-mono font-bold tracking-widest text-slate-400 select-none">
        {Math.min(Math.round(scrollProgress * 100), 100)}%
      </div>

      <Navbar />
      <main>
        {/* Mount all sections */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && <MainAppContent />}
    </ThemeProvider>
  )
}
