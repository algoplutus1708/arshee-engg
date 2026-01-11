"use client"

import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useCallback } from "react"

const services = [
  {
    title: "Testing & Commissioning",
    subtitle: "Complete Solutions",
    description: "Comprehensive testing ensuring safety and performance standards for rolling stock.",
    code: "T&C",
    dark: true,
    gradient: "bg-[#1d1d1f]",
    textColor: "text-white",
    subtitleColor: "text-white/60",
    descColor: "text-white/40",
    btnBg: "bg-[#0071e3] hover:bg-[#0077ED] active:bg-[#0077ED]",
    btnText: "text-white",
  },
  {
    title: "Homologation",
    subtitle: "Certification & Validation",
    description: "Complete certification and validation services for rail systems.",
    code: "HOM",
    dark: false,
    gradient: "bg-gradient-to-br from-[#fbbd61] via-[#f5a623] to-[#e8930c]",
    textColor: "text-[#1d1d1f]",
    subtitleColor: "text-[#1d1d1f]/70",
    descColor: "text-[#1d1d1f]/50",
    btnBg: "bg-[#1d1d1f] hover:bg-[#1d1d1f]/80 active:bg-[#1d1d1f]/80",
    btnText: "text-white",
  },
  {
    title: "Consulting",
    subtitle: "Expert Engineering",
    description: "Expert consultation for complex rail projects worldwide.",
    code: "CON",
    dark: false,
    gradient: "bg-gradient-to-br from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed]",
    textColor: "text-white",
    subtitleColor: "text-white/70",
    descColor: "text-white/50",
    btnBg: "bg-white hover:bg-white/90 active:bg-white/90",
    btnText: "text-[#1d1d1f]",
  },
  {
    title: "Retrofit",
    subtitle: "Modernization Services",
    description: "Upgrade and modernize existing rolling stock systems.",
    code: "RET",
    dark: false,
    gradient: "bg-gradient-to-br from-[#34d399] via-[#10b981] to-[#059669]",
    textColor: "text-white",
    subtitleColor: "text-white/70",
    descColor: "text-white/50",
    btnBg: "bg-[#1d1d1f] hover:bg-[#1d1d1f]/80 active:bg-[#1d1d1f]/80",
    btnText: "text-white",
  },
  {
    title: "Documentation",
    subtitle: "Technical Manuals",
    description: "Comprehensive technical documentation and manuals.",
    code: "DOC",
    dark: false,
    gradient: "bg-white",
    textColor: "text-[#1d1d1f]",
    subtitleColor: "text-[#86868b]",
    descColor: "text-[#86868b]",
    btnBg: "bg-[#0071e3] hover:bg-[#0077ED] active:bg-[#0077ED]",
    btnText: "text-white",
  },
  {
    title: "Troubleshooting",
    subtitle: "Rapid Diagnostics",
    description: "Quick diagnosis and resolution of complex issues.",
    code: "TRB",
    dark: true,
    gradient: "bg-gradient-to-br from-[#f87171] via-[#ef4444] to-[#dc2626]",
    textColor: "text-white",
    subtitleColor: "text-white/70",
    descColor: "text-white/50",
    btnBg: "bg-white hover:bg-white/90 active:bg-white/90",
    btnText: "text-[#1d1d1f]",
  },
]

const secondaryServices = [
  { title: "Retrofit", description: "Modernization services" },
  { title: "Documentation", description: "Technical manuals" },
  { title: "Troubleshooting", description: "Rapid diagnostics" },
  { title: "Maintenance", description: "Infrastructure care" },
]

export function ServicesGrid() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % services.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [isPaused, nextSlide])

  const currentService = services[currentSlide]

  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3 space-y-2 sm:space-y-3">
        <div
          className="relative rounded-2xl sm:rounded-[28px] overflow-hidden min-h-[380px] sm:min-h-[420px] md:min-h-[480px] lg:min-h-[500px] xl:min-h-[550px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slides */}
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${currentService.gradient} ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Background Code */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <span
                  className={`text-[60px] sm:text-[100px] md:text-[140px] lg:text-[200px] xl:text-[240px] font-semibold tracking-tighter select-none ${
                    service.dark ? "text-white/5" : "text-black/5"
                  }`}
                >
                  {service.code}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-end h-full min-h-[380px] sm:min-h-[420px] md:min-h-[480px] lg:min-h-[500px] xl:min-h-[550px] p-5 sm:p-8 md:p-10 lg:p-12 xl:p-16">
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight ${service.textColor} mb-1 sm:mb-2`}
                >
                  {service.title}
                </h2>
                <p className={`text-base sm:text-lg lg:text-xl ${service.subtitleColor} mb-1`}>{service.subtitle}.</p>
                <p
                  className={`text-xs sm:text-sm lg:text-base ${service.descColor} mb-4 sm:mb-6 xl:mb-8 max-w-md lg:max-w-lg`}
                >
                  {service.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Link
                    href={`/services/${service.title.toLowerCase().replace(/ & /g, "-")}`}
                    className={`inline-flex items-center justify-center rounded-full ${service.btnBg} px-5 lg:px-6 py-2.5 sm:py-2 lg:py-2.5 text-sm lg:text-base font-normal ${service.btnText} transition-colors`}
                  >
                    Learn more
                  </Link>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center justify-center rounded-full ${
                      service.dark
                        ? "bg-white/10 border border-white/20 text-white hover:bg-white/20 active:bg-white/20"
                        : "bg-black/10 border border-black/20 text-black hover:bg-black/20 active:bg-black/20"
                    } px-5 lg:px-6 py-2.5 sm:py-2 lg:py-2.5 text-sm lg:text-base font-normal transition-colors`}
                  >
                    Get quote
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute left-3 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 items-center justify-center text-white hover:bg-white/30 transition-colors"
            aria-label="Previous service"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute right-3 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 items-center justify-center text-white hover:bg-white/30 transition-colors"
            aria-label="Next service"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 lg:right-12 z-20 flex items-center gap-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 lg:h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "w-5 sm:w-6 lg:w-8 bg-white" : "w-2 lg:w-2.5 bg-white/40 active:bg-white/60"
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <div className="hidden sm:block absolute top-4 sm:top-6 lg:top-8 right-4 sm:right-6 lg:right-12 z-20">
            <span className="text-xs lg:text-sm text-white/60 font-medium tracking-wide">
              {String(currentSlide + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Services Comparison Section */}
        <div className="bg-white rounded-2xl sm:rounded-[28px] py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1d1d1f] text-center mb-8 sm:mb-12 lg:mb-16">
            Which service is right
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>for your project?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            {secondaryServices.map((service) => (
              <div key={service.title} className="text-center group cursor-pointer">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto mb-3 sm:mb-4 rounded-full bg-[#f5f5f7] flex items-center justify-center group-hover:bg-[#0071e3]/10 group-active:bg-[#0071e3]/10 transition-colors">
                  <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#1d1d1f] group-hover:text-[#0071e3] group-active:text-[#0071e3] transition-colors">
                    {service.title.charAt(0)}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-[#1d1d1f] mb-0.5 sm:mb-1">
                  {service.title}
                </h4>
                <p className="text-[10px] sm:text-xs lg:text-sm text-[#86868b] mb-2 sm:mb-3">{service.description}</p>
                <Link
                  href={`/services/${service.title.toLowerCase()}`}
                  className="inline-flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs lg:text-sm text-[#0071e3] hover:underline"
                >
                  Learn more <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
