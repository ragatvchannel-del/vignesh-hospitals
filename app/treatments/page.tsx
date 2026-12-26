import { TreatmentsHero } from "@/components/treatments/treatments-hero"
import { TreatmentsGrid } from "@/components/treatments/treatments-grid"
import { TreatmentsVideo } from "@/components/treatments/treatments-video"
import { TreatmentsTestimonials } from "@/components/treatments/treatments-testimonials"
import { TreatmentsCTA } from "@/components/treatments/treatments-cta"
import { pageMetadata } from "@/lib/seo"

import WhatsAppPopup from "@/components/WhatsAppPopup"

export const metadata = pageMetadata({
  title: "Siddha & Homeopathy Treatments in Salem | Vignesh Hospital",
  description:
    "Explore Siddha and Homeopathy treatments in Salem for asthma, kidney stones, arthritis, piles, hair fall, skin problems, PCOD, infertility and ulcers.",
  path: "/treatments",
})

export default function TreatmentsPage() {
  return (
    <article className="min-h-screen bg-gray-50">
      <header>
        <TreatmentsHero />
      </header>
   
      <WhatsAppPopup />

      <section aria-label="Treatment services and specializations">
        <TreatmentsGrid />
      </section>
      
      <section aria-label="Treatment demonstration video">
        <TreatmentsVideo />
      </section>
      
      <section aria-label="Patient testimonials for treatments">
        <TreatmentsTestimonials />
      </section>
      
      <section aria-label="Book treatment consultation">
        <TreatmentsCTA />
      </section>
    </article>
  )
}
