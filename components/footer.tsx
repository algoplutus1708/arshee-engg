import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Logo & Copyright */}
          <div className="space-y-3 sm:space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-xl sm:text-2xl font-bold tracking-tight">
                <span className="text-primary">A</span>
                <span className="text-[#DC2626]">E</span>
                <span className="text-foreground">I</span>
              </span>
            </Link>
            <p className="text-xs lg:text-sm text-gray-500 leading-relaxed">Arshee Engineering & Innovations</p>
            <p className="text-xs lg:text-sm text-gray-500">© 2026 AEI. All rights reserved.</p>
          </div>

          {/* Contact */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-foreground tracking-tight">Contact</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href="tel:+919147090666"
                  className="flex items-center gap-2 text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" />
                  (+91) 9147090666
                </a>
              </li>
              <li>
                <a
                  href="mailto:scm@arshee-enginv.com"
                  className="flex items-center gap-2 text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" />
                  scm@arshee-enginv.com
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-foreground tracking-tight">
              Corporate Office
            </h4>
            <div className="flex items-start gap-2 text-xs lg:text-sm text-gray-500 leading-relaxed">
              <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 mt-0.5 flex-shrink-0" />
              <span>
                Arshee Engineering & Innovations
                <br />
                Corporate Office Address
                <br />
                India
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-foreground tracking-tight">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/career"
                  className="text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  Career
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-xs lg:text-sm text-gray-500 hover:text-foreground active:text-foreground transition-colors"
                >
                  Gallery
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-gray-200">
          <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500 text-center">
            Precision in Motion. Engineering Excellence Since 2020.
          </p>
        </div>
      </div>
    </footer>
  )
}
