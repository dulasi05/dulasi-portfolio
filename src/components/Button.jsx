import React, { useState, useEffect } from "react"
import { useTheme } from "./ThemeProvider"

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  ...props
}) {
  const { accentColor } = useTheme()
  const [ripples, setRipples] = useState([])

  const baseStyles =
    "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 cursor-pointer font-sans uppercase tracking-widest text-[10px] relative overflow-hidden select-none hover:-translate-y-[2px]"

  const sizes = {
    sm: "px-5 py-2.5",
    md: "px-6.5 py-3.5",
    lg: "px-8 py-4.5",
  }

  // Accent theme gradients
  const gradients =
    accentColor === "purple"
      ? "from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.45)] focus-visible:outline-violet-500"
      : "from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:shadow-[0_0_30px_rgba(59,130,246,0.45)] focus-visible:outline-blue-500"

  const borderStyles =
    accentColor === "purple"
      ? "border border-purple-500/25 hover:border-purple-500/50"
      : "border border-blue-500/25 hover:border-blue-500/50"

  const variants = {
    primary: `bg-gradient-to-r ${gradients} text-white`,
    secondary: `glass text-white ${borderStyles} hover:bg-white/10 shadow-apple-glass`,
    ghost: "text-slate-400 hover:text-white hover:bg-white/5",
  }

  const handlePointerDown = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 2.5
    const newRipple = { id: Date.now(), x, y, size }
    setRipples((prev) => [...prev, newRipple])

    if (onClick) onClick(e)
  }

  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1))
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [ripples])

  return (
    <button
      onPointerDown={handlePointerDown}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      <span className="ripple-container">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="ripple"
            style={{
              width: ripple.size,
              height: ripple.size,
              left: ripple.x - ripple.size / 2,
              top: ripple.y - ripple.size / 2,
            }}
          />
        ))}
      </span>
    </button>
  )
}
