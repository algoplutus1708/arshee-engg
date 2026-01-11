import Image from "next/image"
import Link from "next/link"

export function AboutIntro() {
  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3">
        {/* Main About Card */}
        <div className="bg-white rounded-2xl sm:rounded-[28px] overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Text Content */}
            <div className="flex-1 p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 flex flex-col justify-center order-2 lg:order-1">
              <span className="text-xs lg:text-sm font-medium text-[#6e6e73] uppercase tracking-wide mb-2">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-[#1d1d1f] mb-4 sm:mb-6">
                Founded in 2020.
              </h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-[#1d1d1f] leading-relaxed mb-3 sm:mb-4">
                Under the leadership of CEO <span className="font-semibold">Mr. Tirthankar Ghosh</span>, Arshee
                Engineering has established itself as an expert in rolling stock testing.
              </p>
              <p className="text-[#6e6e73] text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-lg xl:max-w-xl">
                Delivering precision-driven solutions for the railway industry across India, partnering with global
                leaders like Alstom and Siemens.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center h-11 lg:h-12 px-6 lg:px-8 rounded-full bg-[#0071e3] text-white text-sm lg:text-base font-medium hover:bg-[#0077ed] active:bg-[#0077ed] transition-colors"
                >
                  Learn more
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center justify-center h-11 lg:h-12 px-6 lg:px-8 rounded-full bg-transparent text-[#0071e3] text-sm lg:text-base font-medium border border-[#0071e3] hover:bg-[#0071e3] hover:text-white active:bg-[#0071e3] active:text-white transition-colors"
                >
                  View our work
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="flex-1 relative min-h-[250px] sm:min-h-[300px] lg:min-h-[500px] xl:min-h-[550px] order-1 lg:order-2">
              <Image
                src="/engineers-working-in-railway-workshop-with-safety-.jpg"
                alt="AEI Engineers at work"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:hidden" />
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mt-2 sm:mt-3">
          <div className="bg-white rounded-xl sm:rounded-[20px] p-4 sm:p-6 lg:p-8 text-center">
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
              5+
            </span>
            <span className="text-xs sm:text-sm lg:text-base text-[#6e6e73]">Years of Excellence</span>
          </div>
          <div className="bg-white rounded-xl sm:rounded-[20px] p-4 sm:p-6 lg:p-8 text-center">
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
              50+
            </span>
            <span className="text-xs sm:text-sm lg:text-base text-[#6e6e73]">Projects Delivered</span>
          </div>
          <div className="bg-white rounded-xl sm:rounded-[20px] p-4 sm:p-6 lg:p-8 text-center">
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
              10+
            </span>
            <span className="text-xs sm:text-sm lg:text-base text-[#6e6e73]">Industry Partners</span>
          </div>
          <div className="bg-white rounded-xl sm:rounded-[20px] p-4 sm:p-6 lg:p-8 text-center">
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
              100%
            </span>
            <span className="text-xs sm:text-sm lg:text-base text-[#6e6e73]">Client Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  )
}
