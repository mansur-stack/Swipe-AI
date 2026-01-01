import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Features } from "@/components/features"
import { Pricing } from "@/components/pricing"
import { Team } from "@/components/team"
import { FAQ } from "@/components/faq"
import { Testimonials } from "@/components/testimonials"
import { Press } from "@/components/press"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <Pricing />
      <Team />
      <Press />
      <FAQ />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
