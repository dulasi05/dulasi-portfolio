import React, { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Mail, MapPin, CheckCircle2, AlertCircle } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import Container from "./Container"
import SectionTitle from "./SectionTitle"
import Card from "./Card"
import Button from "./Button"
import Magnetic from "./Magnetic"

export default function Contact() {
  const formRef = useRef(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState(null) // "success" | "error" | null
  const [showToast, setShowToast] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSending(true)
    setStatus(null)
    setShowToast(false)

    const formData = new FormData(formRef.current)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus("success")
        setShowToast(true)
        formRef.current?.reset()
      } else {
        setStatus("error")
      }
    } catch (err) {
      setStatus("error")
    } finally {
      setIsSending(false)
    }
  }

  // Auto-dismiss success toast after 4 seconds
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false)
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [showToast])

  return (
    <Container id="contact" className="border-t border-white/5 bg-[#0A0A0A]/50">
      <SectionTitle title="Get In Touch" subtitle="Contact Me" align="left" className="mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Direct links & coordinates */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-display text-white tracking-tight">
              Let's talk about engineering
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed font-sans max-w-sm">
              Have an opening for a Data Analyst or Python developer? Drop a line or email me directly at my address.
            </p>
          </div>

          <div className="space-y-6 font-sans text-sm">
            <a
              href="mailto:dulasikrishna76@gmail.com"
              className="flex items-center gap-4 text-slate-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-all duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium">dulasikrishna76@gmail.com</span>
            </a>

            <div className="flex items-center gap-4 text-slate-400">
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="font-medium">India</span>
            </div>
          </div>

          {/* Social Badges */}
          <div className="flex items-center gap-4 pt-4">
            {[
              { icon: <FaGithub className="w-5 h-5" />, href: "https://github.com/dulasi05", label: "GitHub", style: "hover:border-slate-500 hover:text-white" },
              { icon: <FaLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/dulasi-krishna-p-507715340", label: "LinkedIn", style: "hover:border-violet-500 hover:text-violet-400" },
              { icon: <Mail className="w-5 h-5" />, href: "mailto:dulasikrishna76@gmail.com", label: "Email", style: "hover:border-blue-500 hover:text-blue-400" },
            ].map((social) => (
              <Magnetic key={social.label} range={0.25}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-11 h-11 rounded-full border border-white/5 bg-white/2 flex items-center justify-center text-slate-400 transition-all duration-300 hover:scale-115 hover:rotate-6 cursor-pointer ${social.style}`}
                  title={social.label}
                >
                  {social.icon}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Form with Floating Labels */}
        <div className="lg:col-span-7">
          <Card hoverEffect={false} className="p-8">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 font-sans">
              
              {/* Web3Forms access key — never rendered visibly */}
              <input type="hidden" name="access_key" value="cec01237-b0fa-4d1a-a0d4-df43bb1b146c" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name Input with Floating Label */}
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder=" "
                    className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/2 border border-white/5 focus:border-violet-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-white text-sm outline-none transition-all duration-300 placeholder-transparent"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-4 text-slate-400 text-xs sm:text-sm transition-all duration-300 pointer-events-none peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-violet-400"
                  >
                    Your Name
                  </label>
                </div>

                {/* Email Input with Floating Label */}
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder=" "
                    className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/2 border border-white/5 focus:border-violet-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-white text-sm outline-none transition-all duration-300 placeholder-transparent"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-4 text-slate-400 text-xs sm:text-sm transition-all duration-300 pointer-events-none peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-violet-400"
                  >
                    Your Email
                  </label>
                </div>

              </div>

              {/* Subject Input with Floating Label */}
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder=" "
                  className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/2 border border-white/5 focus:border-violet-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-white text-sm outline-none transition-all duration-300 placeholder-transparent"
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 top-4 text-slate-400 text-xs sm:text-sm transition-all duration-300 pointer-events-none peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-violet-400"
                >
                  Subject
                </label>
              </div>

              {/* Message Input with Floating Label */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  placeholder=" "
                  className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/2 border border-white/5 focus:border-violet-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-white text-sm outline-none resize-none transition-all duration-300 placeholder-transparent"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-4 text-slate-400 text-xs sm:text-sm transition-all duration-300 pointer-events-none peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-violet-400"
                >
                  Message
                </label>
              </div>

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Error sending message. Please try emailing directly.</span>
                </motion.div>
              )}

              <Button
                variant="primary"
                size="md"
                type="submit"
                disabled={isSending}
                className="w-full sm:w-auto gap-2"
              >
                {isSending ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </Button>

            </form>
          </Card>
        </div>

      </div>

      {/* Floating success notification toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[9999] p-4 rounded-2xl glass border border-emerald-500/30 bg-emerald-950/85 text-emerald-300 shadow-2xl flex items-center gap-3.5 max-w-sm font-sans"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div className="space-y-0.5">
              <p className="font-black text-white uppercase tracking-widest text-[9px]">Message Sent</p>
              <p className="text-slate-300 text-xs font-semibold">Dulasi will get back to you soon!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  )
}
