import { ArrowDown, Hospital, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ONLINE_CONSULTATION_URL } from "@/lib/online-consultation"

const CARD = "bg-white rounded-xl border-2 p-6 flex flex-col items-start shadow-sm"

/** The two ways to see the doctor. "Visit the hospital" goes to the form lower on the same page. */
export function VisitChoice({ formId }: { formId: string }) {
  return (
    <section aria-label="Choose how to see the doctor" className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
      <div className={`${CARD} border-green-600`}>
        <h2 className="text-xl font-bold text-gray-900 flex items-center mb-2">
          <Hospital className="h-6 w-6 text-green-600 mr-2 shrink-0" aria-hidden="true" />
          Visit the hospital
        </h2>
        <p className="text-gray-600 mb-4 flex-1">See the doctor in person in Salem. Fill in the form on this page.</p>
        <Button asChild size="lg" className="w-full bg-green-700 hover:bg-green-800">
          <a href={`#${formId}`}>
            <ArrowDown className="h-5 w-5 mr-2" aria-hidden="true" />
            Fill the form
          </a>
        </Button>
      </div>
      <div className={`${CARD} border-blue-600`}>
        <h2 className="text-xl font-bold text-gray-900 flex items-center mb-2">
          <Video className="h-6 w-6 text-blue-600 mr-2 shrink-0" aria-hidden="true" />
          Online video consultation
        </h2>
        <p className="text-gray-600 mb-4 flex-1">
          Talk to Dr. R. Ragavendra Balaji from home. Choose a time, pay online and join a private video call.
        </p>
        <Button asChild size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
          <a href={ONLINE_CONSULTATION_URL}>
            <Video className="h-5 w-5 mr-2" aria-hidden="true" />
            See fee and book
          </a>
        </Button>
      </div>
    </section>
  )
}
