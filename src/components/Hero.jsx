import React, { useRef, useState, useEffect } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Mail, Download, ArrowRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import suitRed from "../assets/suit_red.jpg"
import Button from "./Button"
import Magnetic from "./Magnetic"

gsap.registerPlugin(ScrollTrigger)

// Custom SplitText component for character-by-character letter reveal
const SplitText = ({ text, delay = 0, className = "" }) => {
  const letters = text.split("")
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  }

  const letterVariants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`inline-block overflow-hidden pb-1 ${className}`}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block origin-bottom font-display"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  // Track coordinates for 3D tilt and mouse parallax
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const imgParallaxX = useTransform(tiltY, [-0.5, 0.5], [-12, 12])
  const imgParallaxY = useTransform(tiltX, [-0.5, 0.5], [-12, 12])
  const zRot = useTransform(tiltY, [-0.5, 0.5], [-2, 2])

  // Normal tilt degrees range
  const rX = useTransform(tiltX, [-0.5, 0.5], [12, -12])
  const rY = useTransform(tiltY, [-0.5, 0.5], [-12, 12])

  // Mouse move handler for spotlight and tilt dynamics
  const handleMouseMove = (e) => {
    const hero = containerRef.current
    if (!hero) return

    // Position mouse spotlight tracking CSS variable
    const rect = hero.getBoundingClientRect()
    const xPos = e.clientX - rect.left
    const yPos = e.clientY - rect.top
    hero.style.setProperty("--spotlight-x", `${xPos}px`)
    hero.style.setProperty("--spotlight-y", `${yPos}px`)

    // Position image card tilt coordinates
    const card = imageRef.current
    if (card) {
      const cardRect = card.getBoundingClientRect()
      const width = cardRect.width
      const height = cardRect.height
      const cardX = (e.clientX - cardRect.left) / width - 0.5
      const cardY = (e.clientY - cardRect.top) / height - 0.5
      tiltX.set(cardY)
      tiltY.set(cardX)
    }
  }

  const handleMouseLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  // Generate background particles
  const [particles, setParticles] = useState([])
  useEffect(() => {
    const list = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }))
    setParticles(list)
  }, [])

  // GSAP ScrollTrigger timeline to fade out Hero elements beautifully
  useEffect(() => {
    if (!containerRef.current || !contentRef.current || !imageRef.current) return

    const heroCtx = gsap.context(() => {
      // Fade and translate content scroll triggered scrub
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -40,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom 40%",
          scrub: true,
        },
      })

      // Shift and fade image card scroll scrub
      gsap.to(imageRef.current, {
        opacity: 0.1,
        y: -30,
        scale: 0.98,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom 30%",
          scrub: true,
        },
      })
    })

    return () => heroCtx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-apple-black flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern select-none"
    >
      {/* Background spotlight overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300 z-0"
        style={{
          background:
            "radial-gradient(600px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(139, 92, 246, 0.08), transparent 85%)",
        }}
      />

      {/* Background digital noise texture */}
      <div className="absolute inset-0 pointer-events-none bg-noise opacity-[0.015] z-0" />

      {/* Moving background light rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.025] z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,white_20deg,transparent_40deg,transparent_180deg,white_200deg,transparent_220deg,transparent_360deg)]" />
      </div>

      {/* Floating Aurora radial glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-600/5 blur-[140px] rounded-full pointer-events-none -z-10 animate-aurora" />
      <div className="absolute bottom-1/4 right-1/3 w-[550px] h-[550px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none -z-10 animate-aurora" style={{ animationDelay: "-4s" }} />

      {/* Floating upward particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20 pointer-events-none z-0"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -120, 0],
            opacity: [0.05, 0.25, 0.05],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content & Actions */}
          <div
            ref={contentRef}
            className="lg:col-span-7 space-y-8 text-left order-2 lg:order-1"
          >
            {/* Pulsing status badge */}
            <div className="inline-flex items-center gap-x-2.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 text-xs font-bold text-violet-400 tracking-wide select-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Internship
            </div>

            {/* Split Text Heading reveal animations */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold tracking-[0.3em] text-slate-500 uppercase font-sans">
                <SplitText text="HELLO, I'M" delay={0.1} />
              </h2>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none font-display">
                <SplitText text="Dulasi Krishna P" delay={0.3} className="block" />
              </h1>

              {/* Typing Animation roles */}
              <div className="h-10 sm:h-12 flex items-center pt-2">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                  <TypeAnimation
                    sequence={[
                      "Data Analyst",
                      2000,
                      "Python Developer",
                      2000,
                      "Problem Solver",
                      2000,
                      "Tech Enthusiast",
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </span>
              </div>
            </div>

            {/* Structured Paragraph */}
            <p className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-sans">
              I'm a Computer Science Engineering student passionate about Data Analytics, Python, SQL and modern web technologies. I build clean digital experiences and transform raw data into meaningful insights.
            </p>

            {/* Reusable Action buttons wrapped in magnetic triggers */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic range={0.2}>
                <a href="#projects">
                  <Button variant="primary" size="md" className="gap-2 group">
                    Explore My Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </Magnetic>

              <Magnetic range={0.2}>
                <a href="/resume.pdf" download>
                  <Button variant="secondary" size="md" className="gap-2">
                    <Download className="w-4 h-4" /> Download Resume
                  </Button>
                </a>
              </Magnetic>

              <Magnetic range={0.2}>
                <a href="mailto:dulasikrishna76@gmail.com">
                  <Button variant="ghost" size="md" className="text-white hover:bg-white/10">
                    Hire Me
                  </Button>
                </a>
              </Magnetic>
            </div>

            {/* Social Circle Badges with floating and glow animations */}
            <div className="flex items-center gap-4 pt-4">
              {[
                { icon: <FaGithub className="w-5 h-5" />, href: "https://github.com/dulasi05", label: "GitHub", color: "hover:border-slate-500/50 hover:text-white" },
                { icon: <FaLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/dulasi-krishna-p-507715340", label: "LinkedIn", color: "hover:border-violet-500/50 hover:text-violet-400" },
                { icon: <Mail className="w-5 h-5" />, href: "mailto:dulasikrishna76@gmail.com", label: "Email", color: "hover:border-blue-500/50 hover:text-blue-400" }
              ].map((social, idx) => (
                <Magnetic key={social.label} range={0.25}>
                  <motion.div
                    animate={{
                      y: [0, -6, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.4,
                    }}
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-11 h-11 rounded-full border border-white/5 bg-white/2 flex items-center justify-center text-slate-400 transition-all duration-300 hover:scale-115 hover:rotate-6 hover:shadow-apple-glow cursor-pointer ${social.color}`}
                      title={social.label}
                    >
                      {social.icon}
                    </a>
                  </motion.div>
                </Magnetic>
              ))}
            </div>

          </div>

          {/* Right Column: Floating 3D Image Card */}
          <div
            ref={imageRef}
            className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2"
          >
            {/* 3D tilt tracking container */}
            <motion.div
              style={{
                rotateX: rX,
                rotateY: rY,
                transformStyle: "preserve-3d",
              }}
              className="relative max-w-[280px] sm:max-w-[340px] w-full group cursor-pointer animate-float"
            >
              {/* Backglow shadow highlights */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 blur-[65px] rounded-3xl -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Rotating outer frame border outline */}
              <div className="absolute inset-[-1.5px] rounded-3xl bg-gradient-to-tr from-white/10 via-purple-500/20 to-blue-500/20 shadow-apple-glass transition-colors group-hover:from-purple-500/40 group-hover:to-blue-500/40" />

              {/* Glass frame card mask */}
              <motion.div 
                style={{
                  x: imgParallaxX,
                  y: imgParallaxY,
                  rotate: zRot,
                  transformStyle: "preserve-3d",
                }}
                className="relative rounded-[22px] overflow-hidden border border-black bg-apple-dark aspect-[4/5] shadow-[inset_0_4px_30px_rgba(255,255,255,0.05)]"
              >
                <img
                  src={suitRed}
                  alt="Dulasi Krishna P"
                  className="w-full h-full object-cover filter contrast-[1.05] brightness-90 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                
                {/* Diagonal glass shine overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Dark shading mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-indigo-500/5 mix-blend-overlay pointer-events-none" />
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Bouncing scroll down mouse icon hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none select-none z-10">
        <span className="text-[9px] uppercase tracking-[0.25em] text-slate-500 font-bold font-sans">
          Scroll Down
        </span>
        <div className="w-5 h-8 border-2 border-white/10 rounded-full flex justify-center p-1 relative">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-violet-400 rounded-full"
          />
        </div>
      </div>

    </section>
  )
}
