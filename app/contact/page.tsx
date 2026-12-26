import { pageMetadata } from "@/lib/seo"
import ContactPageClient from "./ContactPageClient"

export const metadata = pageMetadata({
  title: "Contact Vignesh Hospital, Salem | Address, Phone & Maps",
  description:
    "Find Vignesh Hospital in Salem: 2nd Agraharam (main branch), Junction, and Ruthra Clinic at Thiruvagoundanur Bypass. Phone, WhatsApp, maps and directions.",
  path: "/contact",
})

export default function ContactPage() {
  return <ContactPageClient />
}
