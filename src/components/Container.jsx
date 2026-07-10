import React from "react"
import { motion } from "framer-motion"

export default function Container({
  children,
  id,
  className = "",
  innerClassName = "",
  animate = true,
  ...props
}) {
  const sectionProps = {
    id,
    className: `w-full py-16 sm:py-24 md:py-32 relative overflow-hidden bg-apple-black text-white ${className}`,
    ...props,
  }

  const innerProps = {
    className: `mx-auto max-w-7xl px-6 lg:px-8 ${innerClassName}`,
  }

  if (animate) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        {...sectionProps}
      >
        <div {...innerProps}>{children}</div>
      </motion.section>
    )
  }

  return (
    <section {...sectionProps}>
      <div {...innerProps}>{children}</div>
    </section>
  )
}
