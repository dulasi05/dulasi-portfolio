import React, { createContext, useContext, useState, useEffect } from "react"

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // Retain existing accent variables
  const [accentColor, setAccentColor] = useState("purple") // "purple" | "blue"
  const [isGlowEnabled, setIsGlowEnabled] = useState(true)

  // Manage light / dark themes saved in localStorage
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark"
    const saved = localStorage.getItem("theme-pref")
    return saved === "light" ? "light" : "dark"
  })

  // Synchronize document classes with theme state
  useEffect(() => {
    const root = document.documentElement
    if (theme === "light") {
      root.classList.remove("dark")
      root.classList.add("light")
    } else {
      root.classList.remove("light")
      root.classList.add("dark")
    }
    localStorage.setItem("theme-pref", theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }

  const toggleAccent = () => {
    setAccentColor((prev) => (prev === "purple" ? "blue" : "purple"))
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        accentColor,
        setAccentColor,
        isGlowEnabled,
        setIsGlowEnabled,
        toggleAccent,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
