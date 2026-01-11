import Image from "next/image"

const clients = [
  { name: "Alstom", logo: "/alstom-logo-simple.jpg" },
  { name: "Kinet", logo: "/kinet-railway-logo-simple.jpg" },
  { name: "BEML", logo: "/beml-logo-simple.jpg" },
  { name: "Siemens", logo: "/siemens-logo-simple.jpg" },
  { name: "RDSO", logo: "/rdso-indian-railways-logo-simple.jpg" },
]

export function ClientsSection() {
  return (
    <section className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1200px] px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3">
        <div className="bg-white rounded-2xl sm:rounded-[28px] py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-12">
          <p className="text-center text-[10px] sm:text-xs lg:text-sm font-medium text-[#86868b] uppercase tracking-wide mb-6 sm:mb-8 lg:mb-10">
            Trusted by Industry Leaders
          </p>
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex-shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 active:grayscale-0 active:opacity-100 transition-all duration-300"
              >
                <Image
                  src={client.logo || "/placeholder.svg"}
                  alt={`${client.name} logo`}
                  width={120}
                  height={60}
                  className="h-6 sm:h-8 md:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
