"use client"

import Link from "next/link"
import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const heroSlides = [
  {
    title: "Precision in Motion.",
    subtitle: "Testing, Validation, and Engineering for the Future of Rail.",
    tagline: "Industry-leading expertise since 2020.",
    image: "/high-tech-modern-train-undercarriage-engineering-t.jpg",
    gradient: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
  },
  {
    title: "Engineering Excellence.",
    subtitle: "Advanced Bogie Testing & Commissioning Services.",
    tagline: "Trusted by Alstom, Siemens & BEML.",
    image: "/gallery-bogie-assembly.jpg",
    gradient: "from-[#0f0f23] via-[#1a1a3e] to-[#2d1f4e]",
  },
  {
    title: "Innovation at Scale.",
    subtitle: "Comprehensive Rolling Stock Solutions.",
    tagline: "From concept to commissioning.",
    image: "/gallery-train-assembly.jpg",
    gradient: "from-[#1e3a5f] via-[#1a3a52] to-[#0f2940]",
  },
  {
    title: "Safety First.",
    subtitle: "Rigorous Testing & Quality Assurance.",
    tagline: "Meeting international standards.",
    image: "/gallery-wheel-testing.jpg",
    gradient: "from-[#2d2d2d] via-[#1f1f1f] to-[#0a0a0a]",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3">
        <div
          className="relative rounded-2xl sm:rounded-[28px] overflow-hidden min-h-[400px] sm:min-h-[480px] md:min-h-[520px] lg:min-h-[580px] xl:min-h-[620px]"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Slides */}
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out bg-gradient-to-br ${slide.gradient} ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content - Enhanced typography for larger screens */}
              <div className="relative z-10 flex flex-col justify-end h-full min-h-[400px] sm:min-h-[480px] md:min-h-[520px] lg:min-h-[580px] xl:min-h-[620px] p-5 sm:p-8 md:p-10 lg:p-12 xl:p-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-white mb-2 xl:mb-3">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 mb-1 sm:mb-2 max-w-lg lg:max-w-xl">
                  {slide.subtitle}
                </p>
                <p className="text-xs sm:text-sm lg:text-base text-white/60 mb-4 sm:mb-6 xl:mb-8">{slide.tagline}</p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full bg-[#0071e3] px-5 lg:px-6 py-2.5 sm:py-2 lg:py-2.5 text-sm lg:text-base font-normal text-white hover:bg-[#0077ED] active:bg-[#0077ED] transition-colors"
                  >
                    Learn more
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 lg:px-6 py-2.5 sm:py-2 lg:py-2.5 text-sm lg:text-base font-normal text-white hover:bg-white/20 active:bg-white/20 transition-colors"
                  >
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute left-3 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute right-3 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-8 lg:right-12 z-20 flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 lg:h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-white w-5 sm:w-6 lg:w-8" : "bg-white/40 w-2 lg:w-2.5 active:bg-white/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
