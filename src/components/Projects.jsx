import React, { useRef } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"
import Button from "./Button"
import Magnetic from "./Magnetic"
import uniservePreview from "../assets/uniserve_preview.png"

export default function Projects() {
  const cardRef = useRef(null)

  // Track coordinates for 3D tilt
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)

  const rX = useTransform(tiltX, [-0.5, 0.5], [8, -8])
  const rY = useTransform(tiltY, [-0.5, 0.5], [-8, 8])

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
    <Container id="projects" className="border-t border-white/5 bg-[#050505]">
      <SectionTitle title="Featured Project" subtitle="My Work" align="center" className="mb-16" />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="perspective-1000 max-w-5xl mx-auto group cursor-pointer"
      >
        {/* Animated gradient frame wrapper on hover */}
        <div className="relative p-[1.5px] rounded-3xl bg-white/5 group-hover:bg-gradient-to-tr group-hover:from-purple-500/25 group-hover:to-blue-500/25 transition-colors duration-500 shadow-2xl">
          
          <Card hoverEffect={false} className="bg-[#0A0A0A]/90 p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Side: Large Preview Image Mockup */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] bg-apple-dark border border-white/5 shadow-2xl">
                <img
                  src={uniservePreview}
                  alt="UniServe Mini Project"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  loading="lazy"
                />
                {/* Glass reflection shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/8 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 to-transparent pointer-events-none" />
              </div>

              {/* Right Side: Project Descriptions & badges */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-violet-400 block font-sans">
                    Collaborative Web Application
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white group-hover:text-violet-400 transition-colors duration-300">
                    UniServe Mini Project
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-sans pt-2">
                    A portal application designed to coordinate university service requests, optimize student facility bookings, and organize student workflows smoothly.
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-1 font-sans">
                  {["HTML", "CSS", "JavaScript", "SQL"].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-white/5 border border-white/8 text-slate-300 text-[10px] uppercase font-bold tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action button wrapped in magnetic trigger */}
                <div className="pt-3">
                  <Magnetic range={0.2}>
                    <a
                      href="https://github.com/ahmdz06/Uniserve-Mini-Project"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block"
                    >
                      <Button variant="primary" size="md" className="gap-2 group">
                        <FaGithub className="w-4 h-4" /> Live GitHub <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Button>
                    </a>
                  </Magnetic>
                </div>
              </div>

            </div>

            {/* Inner background glow reflection */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </Card>

        </div>
      </motion.div>
    </Container>
  )
}
