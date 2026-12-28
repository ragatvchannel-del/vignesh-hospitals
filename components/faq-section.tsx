import { JsonLd } from "@/components/json-ld"
import type { Faq } from "@/lib/faqs"
import { faqSchema } from "@/lib/structured-data"

/** Visible questions and answers plus matching structured data. Use at most once per page. */
export function FaqSection({ faqs, heading = "Frequently asked questions" }: { faqs: Faq[]; heading?: string }) {
  return (
    <section className="bg-white rounded-xl border p-6" aria-labelledby="faq-heading">
      <JsonLd data={faqSchema(faqs)} />
      <h2 id="faq-heading" className="text-2xl font-bold text-gray-900 mb-6">
        {heading}
      </h2>
      <div className="space-y-6">
        {faqs.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
            <p className="text-gray-700 leading-relaxed">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
