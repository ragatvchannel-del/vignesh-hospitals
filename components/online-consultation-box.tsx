import { Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ONLINE_CONSULTATION_URL } from "@/lib/online-consultation"

/** Small box on every treatment page for patients who cannot travel to Salem. */
export function OnlineConsultationBox() {
  return (
    <aside
      aria-label="Online video consultation"
      className="bg-green-50 rounded-xl border border-green-200 p-6 flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <div className="flex-1">
        <p className="text-lg font-bold text-gray-900">Can&apos;t come to Salem? Consult the doctor online</p>
        <p className="text-gray-700 mt-1">Private video call with Dr. R. Ragavendra Balaji.</p>
      </div>
      <Button asChild className="bg-green-700 hover:bg-green-800 shrink-0">
        <a href={ONLINE_CONSULTATION_URL}>
          <Video className="h-5 w-5 mr-2" aria-hidden="true" />
          See fee and book
        </a>
      </Button>
    </aside>
  )
}
