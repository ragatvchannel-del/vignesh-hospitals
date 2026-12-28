import Link from "next/link"
import { Calendar, Phone } from "lucide-react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { BranchList } from "@/components/branch-list"
import { FaqSection } from "@/components/faq-section"
import { Button } from "@/components/ui/button"
import WhatsAppPopup from "@/components/WhatsAppPopup"
import type { Faq } from "@/lib/faqs"
import { treatments } from "@/lib/treatments"

interface SystemPageProps {
  path: string
  crumb: string
  heading: string
  intro: string
  /** Short introduction in Tamil */
  tamil: string
  sections: { heading: string; paragraphs: string[] }[]
  doctor: { name: string; href: string; summary: string }
  faqs: Faq[]
  other: { label: string; href: string }
}

/** Shared layout of the Siddha and Homeopathy hospital pages. */
export function SystemPage({ path, crumb, heading, intro, tamil, sections, doctor, faqs, other }: SystemPageProps) {
  return (
    <article className="min-h-screen bg-gray-50 py-10">
      <WhatsAppPopup />
      <div className="container mx-auto px-4 max-w-4xl">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: crumb, path },
          ]}
        />
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{heading}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">{intro}</p>
          <p lang="ta" className="text-gray-700 leading-relaxed mt-4">
            {tamil}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
              <Link href="/appointment">
                <Calendar className="h-5 w-5 mr-2" aria-hidden="true" />
                Book Appointment
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-green-700 text-green-700">
              <a href="tel:+919626361797">
                <Phone className="h-5 w-5 mr-2" aria-hidden="true" />
                Call +91 96263 61797
              </a>
            </Button>
          </div>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="bg-white rounded-xl border p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-gray-700 leading-relaxed mb-3 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section className="bg-white rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your doctor: {doctor.name}</h2>
            <p className="text-gray-700 leading-relaxed mb-3">{doctor.summary}</p>
            <Link href={doctor.href} className="text-green-700 underline">
              View the profile of {doctor.name}
            </Link>
          </section>

          <nav aria-label="Conditions" className="bg-white rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Conditions people consult us about</h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}`} className="text-green-700 hover:underline">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <BranchList />
          <FaqSection faqs={faqs} />

          <p className="text-gray-700">
            See also:{" "}
            <Link href={other.href} className="text-green-700 underline">
              {other.label}
            </Link>
          </p>
          <p className="text-sm text-gray-600">
            This page is general information, not a diagnosis. Results vary from person to person. In an emergency, call
            108 or go to the nearest emergency department.
          </p>
        </div>
      </div>
    </article>
  )
}
