"use client"

import Image from "next/image"
import { useState } from "react"

const galleryItems = [
  { id: 1, src: "/gallery-bogie-assembly.jpg", alt: "Train bogie assembly", caption: "Bogie Assembly" },
  { id: 2, src: "/gallery-suspension-system.jpg", alt: "Advanced suspension system", caption: "Suspension Systems" },
  {
    id: 3,
    src: "/gallery-engineers-track.jpg",
    alt: "Engineers working on railway track",
    caption: "Track Inspection",
  },
  { id: 4, src: "/gallery-metro-interior.jpg", alt: "Modern metro train interior", caption: "Metro Interiors" },
  { id: 5, src: "/gallery-wheel-testing.jpg", alt: "Wheel and axle testing", caption: "Wheel Testing" },
  { id: 6, src: "/gallery-control-panel.jpg", alt: "Train control panel systems", caption: "Control Systems" },
  { id: 7, src: "/gallery-train-assembly.jpg", alt: "Train assembly line", caption: "Train Assembly" },
  { id: 8, src: "/gallery-brake-system.jpg", alt: "Brake system components", caption: "Brake Systems" },
  { id: 9, src: "/gallery-workshop.jpg", alt: "Engineering workshop", caption: "Our Workshop" },
]

export function GalleryGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
      {galleryItems.map((item, index) => (
        <div
          key={item.id}
          className={`relative rounded-xl sm:rounded-[20px] overflow-hidden group cursor-pointer ${
            index === 0 || index === 4 ? "sm:col-span-2 lg:col-span-1 aspect-video sm:aspect-[4/3]" : "aspect-square"
          }`}
          onMouseEnter={() => setHoveredId(item.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <Image
            src={item.src || "/placeholder.svg"}
            alt={item.alt}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105 group-active:scale-105"
          />
          <div
            className={`absolute inset-0 bg-black/50 flex items-end p-4 sm:p-5 transition-opacity duration-300 ${
              hoveredId === item.id ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="text-white text-base sm:text-lg font-semibold">{item.caption}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
