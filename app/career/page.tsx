"use client"

import type React from "react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TrendingUp, Globe, Lightbulb, Upload, Plus } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Growth",
    description: "Accelerate your career with continuous learning opportunities and mentorship from industry experts.",
    gradient: "from-[#22c55e] via-[#4ade80] to-[#86efac]",
  },
  {
    icon: Globe,
    title: "Global Projects",
    description: "Work on prestigious projects with world-class partners like Alstom, Siemens, and BEML.",
    gradient: "from-[#3b82f6] via-[#60a5fa] to-[#93c5fd]",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Be at the forefront of railway technology, shaping the future of mobility in India and beyond.",
    gradient: "from-[#f97316] via-[#fb923c] to-[#fdba74]",
  },
]

export default function CareerPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [fileName, setFileName] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData, fileName)
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navigation />

      {/* Hero Section - Apple style */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-[#1d1d1f] rounded-2xl sm:rounded-[28px] py-14 sm:py-16 md:py-20 lg:py-28 px-6 sm:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-3 sm:mb-4">
              Join the Future
              <br />
              of Mobility.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Be part of a team that&apos;s engineering tomorrow&apos;s railways today.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-white rounded-2xl sm:rounded-[28px] py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8 mb-2 sm:mb-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#1d1d1f] text-center">
              Why Arshee?
            </h2>
          </div>

          {/* Benefit Cards - Horizontal scroll on mobile, grid on tablet+ */}
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 sm:pb-0 md:grid md:grid-cols-3 md:overflow-visible scrollbar-hide snap-x snap-mandatory">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className={`relative flex-shrink-0 w-[260px] sm:w-[280px] md:w-auto rounded-2xl sm:rounded-[28px] overflow-hidden bg-gradient-to-br ${benefit.gradient} min-h-[300px] sm:min-h-[340px] md:min-h-[380px] snap-start`}
              >
                <div className="flex flex-col justify-between h-full min-h-[300px] sm:min-h-[340px] md:min-h-[380px] p-5 sm:p-6">
                  <div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 flex items-center justify-center mb-3 sm:mb-4">
                      <benefit.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">{benefit.title}</h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{benefit.description}</p>
                  </div>
                  <button className="self-start w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 active:bg-white/30 transition-colors">
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8 pb-6 sm:pb-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-white rounded-2xl sm:rounded-[28px] py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8">
            <div className="max-w-lg mx-auto">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] text-center mb-6 sm:mb-8">
                Interested in working with us?
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-[#86868b] mb-1.5 sm:mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-[#d2d2d7] bg-[#f5f5f7] text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/50 text-sm"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-[#86868b] mb-1.5 sm:mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-[#d2d2d7] bg-[#f5f5f7] text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/50 text-sm"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#86868b] mb-1.5 sm:mb-2">Upload Resume</label>
                  <label
                    htmlFor="resume"
                    className="flex items-center justify-center gap-2 w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-dashed border-[#d2d2d7] bg-[#f5f5f7] text-[#86868b] hover:border-[#0071e3] hover:text-[#0071e3] active:border-[#0071e3] active:text-[#0071e3] cursor-pointer transition-all text-sm"
                  >
                    <Upload className="w-4 h-4" />
                    <span className="truncate max-w-[200px]">{fileName || "Choose a file"}</span>
                  </label>
                  <input
                    type="file"
                    id="resume"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-[#86868b] mb-1.5 sm:mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-[#d2d2d7] bg-[#f5f5f7] text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/50 resize-none text-sm"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-[#1d1d1f] text-white font-medium text-sm hover:bg-[#1d1d1f]/90 active:bg-[#1d1d1f]/90 transition-colors"
                >
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
