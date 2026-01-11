"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Gallery", href: "/gallery" },
  { name: "Career", href: "/career" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="bg-[#fbfbfd]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex h-11 sm:h-12 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="text-lg sm:text-xl font-semibold tracking-tight">
                <span className="text-[#0071e3]">A</span>
                <span className="text-[#1d1d1f]">E</span>
                <span className="text-[#1d1d1f]">I</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <div key={link.name} className="relative">
                  {link.hasDropdown ? (
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="flex items-center gap-0.5 text-xs font-normal text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                    >
                      {link.name}
                      <ChevronDown
                        className={cn("h-3 w-3 transition-transform duration-200", servicesOpen && "rotate-180")}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-xs font-normal text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}

                  {/* Services Dropdown */}
                  {link.hasDropdown && servicesOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 rounded-2xl bg-white/95 backdrop-blur-xl p-3 shadow-xl border border-black/5">
                      <div className="flex flex-col gap-1">
                        <Link
                          href="/services/civil"
                          className="px-4 py-2 text-xs text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-xl transition-colors"
                          onClick={() => setServicesOpen(false)}
                        >
                          Civil Engineering
                        </Link>
                        <Link
                          href="/services/mechanical"
                          className="px-4 py-2 text-xs text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-xl transition-colors"
                          onClick={() => setServicesOpen(false)}
                        >
                          Mechanical Engineering
                        </Link>
                        <Link
                          href="/services/electrical"
                          className="px-4 py-2 text-xs text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-xl transition-colors"
                          onClick={() => setServicesOpen(false)}
                        >
                          Electrical Solutions
                        </Link>
                        <Link
                          href="/services/consulting"
                          className="px-4 py-2 text-xs text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-xl transition-colors"
                          onClick={() => setServicesOpen(false)}
                        >
                          Consulting Services
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex lg:items-center">
              <Link
                href="/contact"
                className="rounded-full bg-[#0071e3] px-4 py-1.5 text-xs font-normal text-white hover:bg-[#0077ED] transition-colors"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-[#1d1d1f] touch-manipulation"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-11 sm:top-12 bg-[#fbfbfd]/98 backdrop-blur-xl z-50 overflow-y-auto">
            <div className="px-6 py-8 space-y-1 min-h-full">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="flex items-center justify-between w-full py-3 text-xl sm:text-2xl font-semibold text-[#1d1d1f] touch-manipulation"
                      >
                        {link.name}
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-[#86868b] transition-transform duration-200",
                            servicesOpen && "rotate-180",
                          )}
                        />
                      </button>
                      {servicesOpen && (
                        <div className="pl-4 space-y-2 mt-2 pb-2">
                          <Link
                            href="/services/civil"
                            className="block py-2.5 text-base sm:text-lg text-[#86868b] active:text-[#0071e3]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Civil Engineering
                          </Link>
                          <Link
                            href="/services/mechanical"
                            className="block py-2.5 text-base sm:text-lg text-[#86868b] active:text-[#0071e3]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Mechanical Engineering
                          </Link>
                          <Link
                            href="/services/electrical"
                            className="block py-2.5 text-base sm:text-lg text-[#86868b] active:text-[#0071e3]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Electrical Solutions
                          </Link>
                          <Link
                            href="/services/consulting"
                            className="block py-2.5 text-base sm:text-lg text-[#86868b] active:text-[#0071e3]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            Consulting Services
                          </Link>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="block py-3 text-xl sm:text-2xl font-semibold text-[#1d1d1f] active:text-[#0071e3]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-8">
                <Link
                  href="/contact"
                  className="block w-full text-center rounded-full bg-[#0071e3] px-6 py-3.5 text-base sm:text-lg font-semibold text-white active:bg-[#0077ED]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
