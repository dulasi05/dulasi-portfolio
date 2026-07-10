import React from "react"
import { useTheme } from "./ThemeProvider"

export default function Card({
  children,
  className = "",
  hoverEffect = true,
  ...props
}) {
  const { accentColor, isGlowEnabled } = useTheme()

  // Select hover glow colors based on the theme state
  const glowStyle = isGlowEnabled
    ? accentColor === "purple"
      ? "hover:shadow-[0_0_35px_rgba(168,85,247,0.12)] hover:border-purple-500/20"
      : "hover:shadow-[0_0_35px_rgba(59,130,246,0.12)] hover:border-blue-500/20"
    : ""

  return (
    <div
      className={`glass rounded-3xl p-6 shadow-apple-glass transition-all duration-300 ${
        hoverEffect
          ? `hover:-translate-y-1 hover:scale-[1.01] ${glowStyle}`
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
