import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { AlertTriangle, Calendar, CheckCircle, Phone } from "lucide-react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { FaqSection } from "@/components/faq-section"
import { OnlineConsultationBox } from "@/components/online-consultation-box"
import { Button } from "@/components/ui/button"
import WhatsAppPopup from "@/components/WhatsAppPopup"
import { blogPath } from "@/lib/blog-slugs"
import { pageMetadata } from "@/lib/seo"
import { treatments } from "@/lib/treatments"

interface PageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const treatment = treatments.find((t) => t.slug === slug)
  if (!treatment) return {}
  return pageMetadata({
    title: treatment.title,
    description: treatment.description,
    path: `/treatments/${treatment.slug}`,
  })
}

export default async function TreatmentPage({ params }: PageProps) {
  const { slug } = await params
  const treatment = treatments.find((t) => t.slug === slug)
  if (!treatment) notFound()

  const label = treatment.name.toLowerCase().replace("pcod", "PCOD")

  return (
    <article className="min-h-screen bg-gray-50 py-10">
      <WhatsAppPopup />
      <div className="container mx-auto px-4 max-w-4xl">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Treatments", path: "/treatments" },
            { name: treatment.name, path: `/treatments/${treatment.slug}` },
          ]}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{treatment.heading}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">{treatment.intro}</p>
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
          <OnlineConsultationBox />

          <section className="bg-white rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Common symptoms</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {treatment.symptoms.map((symptom) => (
                <li key={symptom} className="flex items-start text-gray-700">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 shrink-0" aria-hidden="true" />
                  {symptom}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {treatment.approachHeading ?? "Our Siddha and Homeopathy approach"}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">{treatment.approach}</p>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">What to expect</h3>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700">
              {treatment.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="bg-amber-50 rounded-xl border border-amber-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <AlertTriangle className="h-5 w-5 text-amber-700 mr-2" aria-hidden="true" />
              When to get medical help quickly
            </h2>
            <p className="text-gray-800 leading-relaxed">{treatment.seekCare}</p>
          </section>

          <section className="bg-white rounded-xl border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Consult our doctors in Salem</h2>
            <p className="text-gray-700 leading-relaxed">
              For {label}, you can consult{" "}
              <Link href="/doctors/dr-ragavendra-balaji" className="text-green-700 underline">
                Dr. R. Ragavendra Balaji
              </Link>{" "}
              or{" "}
              <Link href="/doctors/dr-p-ravi" className="text-green-700 underline">
                Dr. P. Ravi
              </Link>
              . See our{" "}
              <Link href="/contact" className="text-green-700 underline">
                Salem branch addresses and maps
              </Link>
              {treatment.relatedPostId && (
                <>
                  {" "}
                  or read our{" "}
                  <Link href={blogPath(treatment.relatedPostId)} className="text-green-700 underline">
                    related health article
                  </Link>
                </>
              )}
              .
            </p>
          </section>

          {treatment.faqs && <FaqSection faqs={treatment.faqs} />}

          <nav aria-label="Other treatments" className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Other treatments</h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {treatments
                .filter((t) => t.slug !== treatment.slug)
                .map((t) => (
                  <li key={t.slug}>
                    <Link href={`/treatments/${t.slug}`} className="text-green-700 hover:underline">
                      {t.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <p className="text-sm text-gray-600">
            This page is general information, not a diagnosis. Results vary from person to person. Please consult a
            qualified doctor about your condition.
          </p>
        </div>
      </div>
    </article>
  )
}
