import Image from "next/image"
import Link from "next/link"
import { Plus } from "lucide-react"

const features = [
  {
    tag: "Leadership",
    title: "Expert Guidance.",
    description: "Under CEO Mr. Tirthankar Ghosh.",
    gradient: "from-[#7c3aed] via-[#a855f7] to-[#c084fc]",
  },
  {
    tag: "Experience",
    title: "Rolling Stock Testing.",
    description: "Established experts in the industry.",
    gradient: "from-[#f97316] via-[#fb923c] to-[#fdba74]",
  },
  {
    tag: "Founded",
    title: "Since 2020.",
    description: "Precision-driven solutions.",
    gradient: "from-[#0ea5e9] via-[#38bdf8] to-[#7dd3fc]",
  },
]

export function AboutSection() {
  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3">
        {/* Section Header */}
        <div className="bg-white rounded-2xl sm:rounded-[28px] py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 mb-2 sm:mb-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1d1d1f] text-center mb-3 sm:mb-4">
            Get to know AEI.
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#86868b] text-center max-w-2xl lg:max-w-3xl mx-auto">
            Founded in 2020, Arshee Engineering has established itself as an expert in rolling stock testing.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 sm:pb-0 md:grid md:grid-cols-3 md:overflow-visible scrollbar-hide snap-x snap-mandatory">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`relative flex-shrink-0 w-[240px] sm:w-[280px] md:w-auto rounded-2xl sm:rounded-[28px] overflow-hidden bg-gradient-to-br ${feature.gradient} min-h-[300px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px] snap-start`}
            >
              <div className="flex flex-col justify-between h-full min-h-[300px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px] p-5 sm:p-6 lg:p-8">
                <div>
                  <span className="text-[10px] sm:text-xs lg:text-sm font-medium text-white/70 uppercase tracking-wide">
                    {feature.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white mt-1 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-white/80">{feature.description}</p>
                </div>
                <button className="self-start w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 active:bg-white/30 transition-colors">
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* About CTA Card */}
        <div className="bg-[#1d1d1f] rounded-2xl sm:rounded-[28px] mt-2 sm:mt-3 overflow-hidden">
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex-1 p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 order-2 md:order-1">
              <span className="text-[10px] sm:text-xs lg:text-sm font-medium text-[#86868b] uppercase tracking-wide">
                Our Story
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white mt-2 mb-3 sm:mb-4">
                Engineering Excellence
                <br />
                Since 2020.
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-[#86868b] mb-4 sm:mb-6 max-w-md lg:max-w-lg">
                Under the leadership of CEO Mr. Tirthankar Ghosh, delivering precision-driven solutions for the railway
                industry across India.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-[#0071e3] hover:underline text-sm lg:text-base"
              >
                Learn more about us
                <svg className="w-3 h-3 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="flex-1 relative h-[200px] sm:h-[250px] md:h-[350px] lg:h-[400px] xl:h-[450px] w-full order-1 md:order-2">
              <Image
                src="/engineers-working-in-railway-workshop-with-safety-.jpg"
                alt="Engineers in workshop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
