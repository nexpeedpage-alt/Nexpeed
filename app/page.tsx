import { Header } from "@/components/layout/header"
import { Hero } from "@/components/layout/hero"
import { ExamplesSection } from "@/components/layout/examples-section"
import { AdvantagesSection } from "@/components/layout/advantages-section"
import { MidCta } from "@/components/layout/mid-cta"
import { FaqSection } from "@/components/layout/faq-section"
import { ContactSection } from "@/components/layout/contact-section"
import { Footer } from "@/components/layout/footer"
import { FloatingWhatsapp } from "@/components/layout/floating-whatsapp"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ExamplesSection />
      <AdvantagesSection />
      <MidCta />
      <FaqSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsapp />
    </main>
  )
}
