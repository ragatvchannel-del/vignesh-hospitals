import { AboutHero } from "@/components/about/about-hero"
import { AboutStory } from "@/components/about/about-story"
import { AboutTimeline } from "@/components/about/about-timeline"
import { AboutStats } from "@/components/about/about-stats"
import { pageMetadata } from "@/lib/seo"
import WhatsAppPopup from "@/components/WhatsAppPopup"

export const metadata = pageMetadata({
  title: "About Vignesh Hospital | Siddha & Homeopathy Since 1995",
  description:
    "Learn about Vignesh Hospital in Salem, a family-run Siddha and Homeopathy hospital founded in 1995: our story, our values and the milestones along the way.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <article className="min-h-screen">
      <header>
        <AboutHero />
      </header>
      <WhatsAppPopup />
      <section aria-label="Hospital statistics and achievements">
        <AboutStats />
      </section>
      
      <section aria-label="Our story and mission">
        <AboutStory />
      </section>
      
      <section aria-label="Hospital timeline and milestones">
        <AboutTimeline />
      </section>
    </article>
  )
}
