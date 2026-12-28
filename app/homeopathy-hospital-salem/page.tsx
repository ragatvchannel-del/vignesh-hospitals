import { SystemPage } from "@/components/system-page"
import { homeopathyFaqs } from "@/lib/faqs"
import { pageMetadata } from "@/lib/seo"

const path = "/homeopathy-hospital-salem"

export const metadata = pageMetadata({
  title: "Homeopathy Hospital in Salem | Homeo Doctor Near You",
  description:
    "Homeo hospital in Salem with three branches. Consult Dr. R. Ragavendra Balaji, BHMS, MD (Homeopathy). See the branch near you, the fee and how to book.",
  path,
})

export default function HomeopathyHospitalPage() {
  return (
    <SystemPage
      path={path}
      crumb="Homeopathy Hospital in Salem"
      heading="Homeopathy Hospital in Salem"
      intro="Looking for a homeo hospital in Salem? At Vignesh Hospital you can consult Dr. R. Ragavendra Balaji, BHMS, MD (Homeopathy). The hospital has served Salem since 1995, with branches at 2nd Agraharam, Junction and Thiruvagoundanur Bypass."
      tamil="சேலத்தில் ஹோமியோபதி மருத்துவமனை. ஹோமியோபதி மருத்துவர் டாக்டர் ஆர். ராகவேந்திர பாலாஜி, BHMS, MD அவர்களிடம் ஆலோசனை பெற +91 96263 61797 என்ற எண்ணை அழைக்கவும்."
      sections={[
        {
          heading: "What is homeopathy?",
          paragraphs: [
            "Homeopathy is a system of medicine started in Germany by Samuel Hahnemann in the 1790s. The doctor chooses a highly diluted medicine for each person, based on a detailed history of their symptoms and general health.",
            "In India, homeopathy doctors qualify with a BHMS degree, and some go on to an MD (Homeopathy). The system comes under the Ministry of Ayush.",
          ],
        },
        {
          heading: "What to expect at a homeo consultation",
          paragraphs: [
            "The first visit is mostly a conversation. The doctor asks about your symptoms, past illnesses, sleep, diet and stress, and reads your reports. You then agree a plan and a follow-up date.",
            "Dr. Balaji also holds an M.Sc in Psychology, so you can talk about stress, anxiety or low mood along with physical symptoms.",
          ],
        },
      ]}
      doctor={{
        name: "Dr. R. Ragavendra Balaji",
        href: "/doctors/dr-ragavendra-balaji",
        summary:
          "Dr. R. Ragavendra Balaji, BHMS, MD (Homeopathy), M.Sc Psychology, is the chief physician and medical director, with more than 15 years of experience. Dr. Balaji speaks Tamil, English, Malayalam and Hindi.",
      }}
      faqs={homeopathyFaqs}
      other={{ label: "Siddha hospital in Salem", href: "/siddha-hospital-salem" }}
    />
  )
}
