import React from "react"

export default function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  ...props
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 md:py-36 relative overflow-hidden bg-apple-black text-white ${className}`}
      {...props}
    >
      <div className={`mx-auto max-w-7xl px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  )
}
