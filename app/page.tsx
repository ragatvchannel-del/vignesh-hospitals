import { HeroSection } from "@/components/hero-section"
import { AboutPreview } from "@/components/about-preview"
import { TreatmentsPreview } from "@/components/treatments-preview"
import { DoctorsPreview } from "@/components/doctors-preview"
import { OnlineConsultationSection } from "@/components/online-consultation-section"
import { GoogleReviews } from "@/components/google-reviews"
import { StatsSection } from "@/components/stats-section"
import { CTASection } from "@/components/cta-section"
import { BranchList } from "@/components/branch-list"
import { FaqSection } from "@/components/faq-section"
import { homeFaqs } from "@/lib/faqs"
import { pageMetadata } from "@/lib/seo"
import WhatsAppPopup from "@/components/WhatsAppPopup"

export const metadata = pageMetadata({
  title: "Siddha & Homeopathy Hospital in Salem | Vignesh Hospital",
  description:
    "Vignesh Hospital offers Siddha and Homeopathy care in Salem since 1995 for asthma, arthritis, skin problems, piles, PCOD and more. Book an appointment today.",
  path: "/",
})

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section aria-label="Hero section">
        <HeroSection />
      </section>
      
      <WhatsAppPopup />

      <section aria-label="About us preview">
        <AboutPreview />
      </section>
      
      <section aria-label="Hospital statistics">
        <StatsSection />
      </section>
      
      <section aria-label="Treatment services preview">
        <TreatmentsPreview />
      </section>
      
      <section aria-label="Our doctors preview">
        <DoctorsPreview />
      </section>

      <OnlineConsultationSection />
      
      <section aria-label="Google reviews">
        <GoogleReviews />
      </section>
      
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <BranchList />
          <FaqSection faqs={homeFaqs} />
        </div>
      </div>

      <section aria-label="Call to action">
        <CTASection />
      </section>
    </div>
  )
}
