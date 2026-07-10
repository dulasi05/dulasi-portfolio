import { ArrowUp, Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { useTheme } from "./ThemeProvider"
import Magnetic from "./Magnetic"

export default function Footer() {
  const { accentColor } = useTheme()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const gradientColor =
    accentColor === "purple"
      ? "from-purple-500 via-indigo-500 to-blue-500"
      : "from-blue-500 via-cyan-500 to-teal-500"

  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 pt-12 pb-16 font-sans relative overflow-hidden select-none">
      {/* Background noise overlay */}
      <div className="absolute inset-0 pointer-events-none bg-noise opacity-[0.01]" />

      {/* Animated gradient top border line */}
      <div className={`h-[1px] w-full bg-gradient-to-r ${gradientColor} absolute top-0 left-0`} />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
        
        {/* Left column: Brand copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-sm font-black tracking-widest text-white font-display">
            DKP.PORTFOLIO
          </span>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            © {new Date().getFullYear()} Dulasi Krishna P. All Rights Reserved.
          </span>
        </div>

        {/* Center column: Section links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <a href="#home" className="hover:text-white transition-colors duration-300">
            Home
          </a>
          <a href="#about" className="hover:text-white transition-colors duration-300">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors duration-300">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors duration-300">
            Projects
          </a>
          <a href="#education" className="hover:text-white transition-colors duration-300">
            Education
          </a>
          <a href="#certificates" className="hover:text-white transition-colors duration-300">
            Certificates
          </a>
          <a href="#contact" className="hover:text-white transition-colors duration-300">
            Contact
          </a>
        </div>

        {/* Right column: Social shortcuts and Back-To-Top button */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {[
              { icon: <FaGithub className="w-4.5 h-4.5" />, href: "https://github.com/dulasi05", label: "GitHub" },
              { icon: <FaLinkedin className="w-4.5 h-4.5" />, href: "https://www.linkedin.com/in/dulasi-krishna-p-507715340", label: "LinkedIn" },
              { icon: <Mail className="w-4.5 h-4.5" />, href: "mailto:dulasikrishna76@gmail.com", label: "Email" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-white transition-colors duration-300"
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <Magnetic range={0.25}>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-all duration-300 cursor-pointer shadow-md"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </Magnetic>
        </div>

      </div>
    </footer>
  )
}
