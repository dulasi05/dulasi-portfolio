import React from "react"
import { motion } from "framer-motion"
import { Calendar, School } from "lucide-react"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"

export default function Timeline() {
  const timelineData = [
    {
      title: "Computer Science and Engineering",
      institution: "Sri Venkateshwaraa College of Engineering and Technology",
      year: "2023 - 2027 (Expected Graduation)",
      description:
        "Pursuing Bachelor of Technology studies, developing skills in Python coding, SQL databases, analytical models, and computer engineering.",
    },
    {
      title: "Higher Secondary School (HSC)",
      institution: "St. Joseph's Higher Secondary School",
      year: "2021 - 2023",
      description: "Completed higher secondary curriculum with CS focus. Secured a percentage of 69%.",
    },
    {
      title: "Secondary School (SSLC)",
      institution: "St. Dominic Savio Matric Higher Secondary School",
      year: "Completed 2021",
      description: "Acquired secondary school matriculation credentials, establishing core mathematical and programming foundations.",
    },
  ]

  return (
    <Container id="education" className="border-t border-white/5 bg-[#0A0A0A]/50">
      <SectionTitle title="Education Timeline" subtitle="My Journey" align="center" className="mb-16" />

      <div className="relative max-w-5xl mx-auto">
        {/* Central timeline track line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-purple-500 via-indigo-500 to-blue-500 origin-top pointer-events-none"
        />

        {/* Timeline milestones cards list */}
        <div className="space-y-12 relative">
          {timelineData.map((item, idx) => {
            const isLeft = idx % 2 === 0
            return (
              <div
                key={item.title}
                className={`flex flex-col md:flex-row items-start md:items-center relative ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                
                {/* School node indicator */}
                <div className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, damping: 15, delay: idx * 0.12 }}
                    className="w-10 h-10 rounded-full bg-apple-dark border-2 border-purple-500/50 flex items-center justify-center shadow-apple-glow text-purple-400"
                  >
                    <School className="w-4.5 h-4.5" />
                  </motion.div>
                </div>

                {/* Alternating left/right scroll slides */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
                  className={`w-[90%] ml-12 md:ml-0 md:w-[44%] font-sans ${
                    isLeft ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <Card hoverEffect={true} className="p-6 md:p-8">
                    <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : "md:justify-start"}`}>
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      <span className="text-violet-400 text-xs font-bold uppercase tracking-wider">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="text-white text-lg font-bold font-display tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mt-1 mb-3">
                      {item.institution}
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>

              </div>
            )
          })}
        </div>

      </div>
    </Container>
  )
}
