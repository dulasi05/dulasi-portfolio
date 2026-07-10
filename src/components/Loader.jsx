import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Prevent body scroll during active loading
    document.body.style.overflow = "hidden"

    const duration = 2000 // 2 seconds total loading
    const intervalTime = 16
    const steps = duration / intervalTime
    const increment = 100 / steps

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => {
            document.body.style.overflow = ""
            onComplete()
          }, 600)
          return 100
        }
        return next
      })
    }, intervalTime)

    return () => {
      clearInterval(timer)
      document.body.style.overflow = ""
    }
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 bg-apple-black z-[99999] flex flex-col justify-between p-8 sm:p-16 text-white select-none bg-noise opacity-[0.99]"
    >
      {/* Top Meta info */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.25em] text-slate-500 font-bold uppercase font-sans">
        <span>DK.PORTFOLIO</span>
        <span>INITIALIZING</span>
      </div>

      {/* Middle Animated DK logo */}
      <div className="flex flex-col items-center justify-center grow gap-6">
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Circular glow spinner */}
          <div className="absolute inset-0 border-2 border-white/5 border-t-purple-500 rounded-full animate-spin-slow" />
          
          <svg
            className="w-16 h-16 text-white"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Geometric Monogram "D" */}
            <motion.path
              d="M 25 25 L 25 75 C 55 75, 55 25, 25 25"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            {/* Geometric Monogram "K" */}
            <motion.path
              d="M 60 25 L 60 75 M 60 50 L 78 25 M 60 50 L 78 75"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>
        </div>

        {/* Counter */}
        <h2 className="text-3xl font-black font-display tracking-tight leading-none bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          {Math.floor(progress)}%
        </h2>
      </div>

      {/* Bottom Progress Bar */}
      <div className="space-y-4">
        <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[9px] tracking-[0.2em] text-slate-600 font-bold uppercase font-sans">
          <span>Loading Assets</span>
          <span>© {new Date().getFullYear()} DKP</span>
        </div>
      </div>
    </motion.div>
  )
}
