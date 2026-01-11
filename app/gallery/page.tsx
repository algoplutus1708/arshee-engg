import { Navigation } from "@/components/navigation"
import { GalleryGrid } from "@/components/gallery-grid"
import { Footer } from "@/components/footer"
import Link from "next/link"

export const metadata = {
  title: "Gallery | AEI - Arshee Engineering & Innovations",
  description: "Explore our portfolio of railway and rolling stock engineering projects.",
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navigation />

      {/* Hero Section */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-white rounded-2xl sm:rounded-[28px] py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1d1d1f] mb-3 sm:mb-4">
              Our Work
            </h1>
            <p className="text-base sm:text-lg text-[#86868b] max-w-2xl mx-auto">
              A visual journey through our engineering excellence in rolling stock and railway systems.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-white rounded-2xl sm:rounded-[28px] p-3 sm:p-4">
            <GalleryGrid />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-2 sm:py-3 px-3 sm:px-4 lg:px-8 pb-6 sm:pb-8">
        <div className="mx-auto max-w-[980px]">
          <div className="bg-[#1d1d1f] rounded-2xl sm:rounded-[28px] py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3 sm:mb-4">
              Ready to start your project?
            </h2>
            <p className="text-base sm:text-lg text-white/60 mb-6 sm:mb-8">
              Let's discuss how we can bring precision to your next engineering challenge.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-[#0071e3] px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-medium text-white hover:bg-[#0077ED] active:bg-[#0077ED] transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
