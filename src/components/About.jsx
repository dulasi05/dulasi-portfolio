import React, { useRef } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { GraduationCap, Briefcase, Heart, Award } from "lucide-react"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"
import royalEnfield from "../assets/royal_enfield.jpg"

export default function About() {
  const imageRef = useRef(null)

  // Track coordinates for 3D tilt and mouse parallax
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)

  const rX = useTransform(tiltX, [-0.5, 0.5], [10, -10])
  const rY = useTransform(tiltY, [-0.5, 0.5], [-10, 10])

  const handleMouseMove = (e) => {
    const card = imageRef.current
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

  const cardsData = [
    {
      title: "Education",
      icon: <GraduationCap className="w-5 h-5 text-violet-400" />,
      content: (
        <div className="space-y-1.5 text-slate-300 text-xs sm:text-sm font-sans">
          <p className="font-bold text-white">B.Tech Computer Science Engineering</p>
          <p className="text-slate-400 text-[11px] leading-tight">Sri Venkateshwaraa College of Engineering and Technology</p>
          <p className="text-violet-400 font-semibold text-[11px] pt-0.5">Expected Graduation: 2027</p>
        </div>
      ),
    },
    {
      title: "Career Goal",
      icon: <Briefcase className="w-5 h-5 text-blue-400" />,
      content: (
        <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
          Become a Data Analyst and build impactful software solutions that solve analytical and engineering problems.
        </p>
      ),
    },
    {
      title: "Interests",
      icon: <Heart className="w-5 h-5 text-pink-400" />,
      content: (
        <div className="flex flex-wrap gap-1.5 pt-1 font-sans">
          {["Data Analytics", "Python", "Artificial Intelligence", "Modern Web Development"].map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-slate-300 text-[9px] uppercase font-bold tracking-wider"
            >
              {item}
            </span>
          ))}
        </div>
      ),
    },
    {
      title: "Strengths",
      icon: <Award className="w-5 h-5 text-amber-400" />,
      content: (
        <div className="flex flex-wrap gap-1.5 pt-1 font-sans">
          {["Quick Learner", "Leadership", "Communication", "Problem Solving"].map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-white/5 border border-white/8 text-slate-300 text-[9px] uppercase font-bold tracking-wider"
            >
              {item}
            </span>
          ))}
        </div>
      ),
    },
  ]

  return (
    <Container id="about" className="border-t border-white/5 bg-[#050505]">
      <SectionTitle title="About Me" subtitle="Biography" align="left" className="mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Photo frame with coordinates 3D tilt */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            ref={imageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" }}
            className="relative max-w-[280px] sm:max-w-[340px] w-full group cursor-pointer animate-float shadow-2xl"
          >
            {/* Ambient drop glow shadow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/15 to-blue-500/15 blur-[60px] rounded-3xl -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-[-1.5px] rounded-3xl bg-gradient-to-tr from-white/10 via-purple-500/25 to-blue-500/25 transition-colors group-hover:from-purple-500/40 group-hover:to-blue-500/40" />

            <div className="relative rounded-[22px] overflow-hidden border border-black bg-apple-dark aspect-[4/5] shadow-[inset_0_4px_30px_rgba(255,255,255,0.05)]">
              <img
                src={royalEnfield}
                alt="Dulasi Krishna P"
                className="w-full h-full object-cover filter contrast-[1.02] brightness-95 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Right Column: Bio paragraph and education cards */}
        <div className="lg:col-span-7 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans"
          >
            I'm Dulasi Krishna P, a Computer Science Engineering student passionate about Data Analytics, Python, SQL, and modern web technologies. I enjoy building real-world applications, solving analytical problems, and continuously learning new technologies to become a professional Data Analyst and Software Developer.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cardsData.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card hoverEffect={true} className="flex flex-col gap-4 h-full">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {card.icon}
                    </div>
                    <h3 className="text-white text-xs font-black uppercase tracking-widest font-sans">
                      {card.title}
                    </h3>
                  </div>
                  <div className="pt-1">{card.content}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </Container>
  )
}
