import React from "react"
import { useTheme } from "./ThemeProvider"

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const { accentColor } = useTheme()

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }

  // Choose accent color styles dynamically
  const gradientAccent =
    accentColor === "purple"
      ? "from-violet-400 via-indigo-400 to-blue-400"
      : "from-blue-400 via-cyan-400 to-teal-400"

  return (
    <div className={`flex flex-col ${alignmentClasses[align]} space-y-3 max-w-3xl ${className}`}>
      {subtitle && (
        <span className="text-xs uppercase tracking-[0.25em] text-slate-500 font-semibold">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-display leading-tight">
        {title}
        <span className={`bg-gradient-to-r ${gradientAccent} bg-clip-text text-transparent`}>
          .
        </span>
      </h2>
    </div>
  )
}
