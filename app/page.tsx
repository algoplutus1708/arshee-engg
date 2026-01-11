import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutIntro } from "@/components/about-intro"
import { ServicesGrid } from "@/components/services-grid"
import { AboutSection } from "@/components/about-section"
import { ClientsSection } from "@/components/clients-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navigation />
      <main>
        <HeroSection />
        <AboutIntro />
        <ServicesGrid />
        <AboutSection />
        <ClientsSection />
      </main>
      <Footer />
    </div>
  )
}
