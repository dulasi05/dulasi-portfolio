import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimate } from "framer-motion"
import { X, Award, Eye, Download, ZoomIn, ZoomOut } from "lucide-react"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"
import pythonCert from "../assets/python_cert.jpg"
import postgresCert from "../assets/postgres_cert.jpg"

function CertificateCard({ cert, onSelect, idx }) {
  const cardRef = useRef(null)

  // Track coordinates for 3D tilt
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)

  const rX = useTransform(tiltX, [-0.5, 0.5], [10, -10])
  const rY = useTransform(tiltY, [-0.5, 0.5], [-10, 10])

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const x = (e.clientX - rect.left) / width - 0.5
    const y = (e.clientY - rect.top) / height - 0.5
    tiltX.set(y)
    tiltY.set(x)
  }

  const handleMouseLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rX,
        rotateY: rY,
        transformStyle: "preserve-3d",
        animationDelay: `${idx * 1.5}s`,
        animationDuration: "7s",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: idx * 0.15 }}
      onClick={() => onSelect(cert)}
      className="perspective-1000 group cursor-pointer animate-float"
    >
      <div className="relative p-[1px] rounded-3xl bg-white/5 group-hover:bg-gradient-to-tr group-hover:from-purple-500/25 group-hover:to-blue-500/25 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
        
        <Card hoverEffect={false} className="bg-[#0A0A0A]/95 p-5 overflow-hidden relative flex flex-col gap-4 select-none group-hover:scale-[1.03] transition-transform duration-500">
          {/* Visual Certificate Frame */}
          <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-apple-dark border border-white/5 relative">
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Hover preview trigger layer */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full bg-apple-black/85 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100 shadow-lg">
                <Eye className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Certificate metadata */}
          <div className="flex items-start gap-3 z-10">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-purple-400 group-hover:text-purple-300 transition-colors">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-white text-sm font-bold tracking-tight font-display group-hover:text-purple-400 transition-colors leading-snug">
                {cert.title}
              </h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest font-sans">
                {cert.provider}
              </p>
            </div>
          </div>

          {/* Diagonal sheen line sweep */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

          {/* Radial Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        </Card>

      </div>
    </motion.div>
  )
}

// Isolated lightbox image controller — all zoom/pan state lives in
// MotionValues so transforms are applied directly to the DOM without
// triggering any React re-renders.
//
// onZoomToggle(isNowZoomed: boolean) — called only on double-click/toggle
// so the parent can update the zoom icon label.
function LightboxImage({ src, alt, onZoomToggle, registerToggle }) {
  const scale = useMotionValue(1)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [scope, animate] = useAnimate()

  // Internal helper: animate to 1x and reset pan
  const zoomOut = () => {
    animate(scope.current, { scale: 1, x: 0, y: 0 }, { duration: 0.35, ease: "easeOut" })
    scale.set(1)
    x.set(0)
    y.set(0)
  }

  // Internal helper: animate to 2x
  const zoomIn = () => {
    animate(scope.current, { scale: 2, x: 0, y: 0 }, { duration: 0.35, ease: "easeOut" })
    scale.set(2)
    x.set(0)
    y.set(0)
  }

  // Wheel zoom: mutate the MotionValue directly — zero re-renders
  const handleWheel = (e) => {
    e.preventDefault()
    const current = scale.get()
    const next = Math.min(Math.max(current - e.deltaY * 0.0018, 1), 3.5)
    scale.set(next)
    if (next === 1) {
      x.set(0)
      y.set(0)
    }
  }

  // Double-click: delegate to shared toggle
  const handleDoubleClick = (e) => {
    e.stopPropagation()
    toggle()
  }

  // Shared toggle — used by both double-click and the zoom button
  const toggle = () => {
    const willZoomIn = scale.get() <= 1
    if (willZoomIn) {
      zoomIn()
    } else {
      zoomOut()
    }
    if (onZoomToggle) onZoomToggle(willZoomIn)
  }

  // Register the toggle fn with the parent once on mount so the
  // zoom button can call it without dispatching DOM events
  useEffect(() => {
    if (registerToggle) registerToggle(toggle)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Attach wheel listener as non-passive so preventDefault works
  const containerRef = useRef(null)
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener("wheel", handleWheel, { passive: false })
    return () => el.removeEventListener("wheel", handleWheel)
  }, [])

  return (
    <div
      ref={containerRef}
      onDoubleClick={handleDoubleClick}
      onClick={(e) => e.stopPropagation()}
      className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl bg-apple-dark max-h-[68vh] aspect-[4/3] flex items-center justify-center"
    >
      <motion.img
        ref={scope}
        src={src}
        alt={alt}
        style={{ scale, x, y }}
        // drag is always enabled — at 1x the constraints keep the image
        // locked in place, so it feels like drag is off
        drag
        dragElastic={0.05}
        dragMomentum={false}
        dragConstraints={{
          left: -300,
          right: 300,
          top: -200,
          bottom: 200,
        }}
        // NO transition-transform className — Framer Motion owns all transforms
        className="w-full h-full object-contain cursor-grab active:cursor-grabbing"
      />

      {/* Diagonal glass reflection — fires once on mount */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ delay: 0.35, duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-20"
      />
    </div>
  )
}

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null)
  // isZoomed only drives the zoom button icon — updated via callback,
  // never used to control the actual zoom transform
  const [isZoomed, setIsZoomed] = useState(false)
  // Ref to a stable toggle function exposed by LightboxImage
  const zoomToggleRef = useRef(null)

  const certificatesData = [
    {
      title: "Python Essentials",
      provider: "Variablz Academy",
      image: pythonCert,
      date: "September 2024",
      badges: ["Python", "Programming"],
    },
    {
      title: "PostgreSQL Essentials",
      provider: "Variablz Academy",
      image: postgresCert,
      date: "October 2024",
      badges: ["SQL", "Database"],
    },
  ]

  // Prevent scroll propagation while modal lightbox is active
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [selectedCert])

  // Switch between certificates via directions (-1 / 1)
  const navigateCert = (direction) => {
    const currentIndex = certificatesData.findIndex((c) => c.title === selectedCert.title)
    let nextIndex = currentIndex + direction
    if (nextIndex < 0) nextIndex = certificatesData.length - 1
    if (nextIndex >= certificatesData.length) nextIndex = 0
    setSelectedCert(certificatesData[nextIndex])
    setIsZoomed(false)
  }

  // Keyboard shortcut listener keys
  useEffect(() => {
    if (!selectedCert) return

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCert(null)
      } else if (e.key === "ArrowLeft") {
        navigateCert(-1)
      } else if (e.key === "ArrowRight") {
        navigateCert(1)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedCert])

  // Save/Download full resolution asset
  const handleDownload = (e) => {
    e.stopPropagation()
    const link = document.createElement("a")
    link.href = selectedCert.image
    link.download = `${selectedCert.title.replace(/\s+/g, "_")}_Certificate.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Container id="certificates" className="border-t border-white/5 bg-[#050505]">
      <SectionTitle title="Licenses & Certificates" subtitle="Credentials" align="left" className="mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
        {certificatesData.map((cert, idx) => (
          <CertificateCard
            key={cert.title}
            cert={cert}
            idx={idx}
            onSelect={(c) => {
              setSelectedCert(c)
              setIsZoomed(false)
            }}
          />
        ))}
      </div>

      {/* Luxury Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 bg-black/85 z-[99999] flex flex-col items-center justify-between p-4 sm:p-8 backdrop-blur-xl cursor-zoom-out select-none lightbox-modal"
          >
            {/* Background SVG noise overlay */}
            <div className="absolute inset-0 pointer-events-none bg-noise opacity-[0.012] z-0" />

            {/* Header controls bar */}
            <div className="w-full flex items-center justify-between z-30 max-w-5xl">
              <div className="text-left font-sans space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  {selectedCert.provider}
                </span>
                <h4 className="text-white text-sm font-bold tracking-tight">
                  {selectedCert.title}
                </h4>
              </div>

              {/* Action nodes */}
              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (zoomToggleRef.current) zoomToggleRef.current()
                  }}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  title="Toggle Zoom"
                >
                  {isZoomed ? <ZoomOut className="w-4.5 h-4.5" /> : <ZoomIn className="w-4.5 h-4.5" />}
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  title="Download Certificate"
                >
                  <Download className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  title="Close modal"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Viewport Frame with zoom/pan */}
            <div className="relative max-w-4xl w-full flex-grow flex items-center justify-center overflow-hidden my-4 sm:my-8 z-10">
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="w-full max-h-[68vh] aspect-[4/3]"
              >
                <LightboxImage
                  key={selectedCert.title}
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  onZoomToggle={(willBeZoomed) => setIsZoomed(willBeZoomed)}
                  registerToggle={(fn) => { zoomToggleRef.current = fn }}
                />
              </motion.div>
            </div>

            {/* Footer Metadata & Badges */}
            <div className="w-full text-center z-30 max-w-3xl flex flex-col items-center gap-4 py-2">
              <div className="flex flex-wrap items-center justify-center gap-3 font-sans text-xs">
                {selectedCert.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3.5 py-1 rounded-md bg-white/5 border border-white/8 text-slate-300 font-bold uppercase tracking-wider text-[9px]"
                  >
                    {badge}
                  </span>
                ))}
                {selectedCert.date && (
                  <span className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">
                    Issued {selectedCert.date}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-[0.2em] font-sans">
                Drag to Pan (when zoomed) • Double Click or Scroll to Zoom • Left/Right Arrows to Navigate
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  )
}
