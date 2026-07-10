import React, { useState, useRef } from "react"
import { motion, useInView, useMotionValue, useTransform } from "framer-motion"
import { Terminal, Cpu, Award } from "lucide-react"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"

// 3D Tilting and Glowing Skill Capsule Card
function SkillCard({ skill }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })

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
      style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
      className="perspective-1000"
    >
      <Card hoverEffect={true} className="flex flex-col gap-3 relative overflow-hidden select-none">
        
        {/* Skill name */}
        <span className="text-white text-sm font-bold tracking-wide font-sans z-10">
          {skill.name}
        </span>

        {/* Linear Progress Bar */}
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative z-10">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
          />
        </div>

        {/* Glowing hover light layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </Card>
    </motion.div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("programming")

  const skillsData = {
    programming: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
    ],
    tools: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Excel", level: 85 },
    ],
    soft: [
      { name: "Leadership", level: 90 },
      { name: "Communication", level: 85 },
      { name: "Problem Solving", level: 90 },
      { name: "Quick Learner", level: 95 },
    ],
  }

  const tabs = [
    { id: "programming", name: "Languages", icon: <Terminal className="w-4 h-4" /> },
    { id: "tools", name: "Tools & IDES", icon: <Cpu className="w-4 h-4" /> },
    { id: "soft", name: "Soft Skills", icon: <Award className="w-4 h-4" /> },
  ]

  return (
    <Container id="skills" className="border-t border-white/5 bg-[#0A0A0A]/50">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionTitle title="Technical Skills" subtitle="My Stack" align="left" className="mx-0" />

        {/* Interactive Tab Filters */}
        <div className="flex items-center gap-2 p-1 glass rounded-full bg-white/2 self-start md:self-auto font-sans">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.icon}
                <span className="relative z-10">{tab.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Skills capsule grid container */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {skillsData[activeTab].map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </motion.div>
    </Container>
  )
}
