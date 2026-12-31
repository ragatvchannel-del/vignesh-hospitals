import Image from "next/image"
import { CalendarCheck, CreditCard, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ONLINE_CONSULTATION_URL } from "@/lib/online-consultation"

const STEPS = [
  { icon: CalendarCheck, title: "Choose a time", text: "Pick a date and time that suits you." },
  { icon: CreditCard, title: "Pay online", text: "See the fee and pay on our online consultation site." },
  { icon: Video, title: "Join the video call", text: "Open your private video call link at your chosen time." },
]

/** Home page section that explains online video consultation in three steps. */
export function OnlineConsultationSection() {
  return (
    <section className="py-20 bg-white" aria-labelledby="online-consultation-heading">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <figure className="mx-auto w-full max-w-sm">
            <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl p-4 shadow-xl">
              <Image
                src="/images/dr-ragavendra-balaji-online.jpg"
                alt="Dr. R. Ragavendra Balaji, Vignesh Hospital Salem"
                width={960}
                height={1280}
                className="w-full aspect-[4/5] object-cover object-top rounded-2xl"
              />
            </div>
            <figcaption className="text-center mt-4">
              <span className="block font-bold text-gray-900">Dr. R. Ragavendra Balaji</span>
              <span className="block text-sm text-gray-600">BHMS, MD (Homeopathy)</span>
            </figcaption>
          </figure>

          <div>
            <p className="text-sm font-semibold text-green-600 uppercase tracking-wide mb-2">
              Online Video Consultation
            </p>
            <h2 id="online-consultation-heading" className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Consult the Doctor <span className="text-green-600">From Home</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Talk to Dr. R. Ragavendra Balaji on a private video call, without travelling to Salem.
            </p>

            <ol className="space-y-6 mb-8">
              {STEPS.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="w-12 h-12 shrink-0 bg-green-100 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-green-600" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {index + 1}. {title}
                    </h3>
                    <p className="text-gray-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Button asChild size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 px-8">
              <a href={ONLINE_CONSULTATION_URL}>
                <Video className="h-5 w-5 mr-2" aria-hidden="true" />
                Book Online
              </a>
            </Button>
            <p className="text-sm text-gray-600 mt-4">
              Not for emergencies. In an emergency, call 108 or go to the nearest hospital.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
