import { SystemPage } from "@/components/system-page"
import { siddhaFaqs } from "@/lib/faqs"
import { pageMetadata } from "@/lib/seo"

const path = "/siddha-hospital-salem"

export const metadata = pageMetadata({
  title: "Siddha Hospital in Salem | Siddha Doctor | Vignesh Hospital",
  description:
    "Siddha hospital in Salem since 1995. Consult Dr. P. Ravi, BSMS, former District Siddha Medical Officer. See branches near you, the fee and how to book.",
  path,
})

export default function SiddhaHospitalPage() {
  return (
    <SystemPage
      path={path}
      crumb="Siddha Hospital in Salem"
      heading="Siddha Hospital in Salem"
      intro="Vignesh Hospital is a Siddha and Homeopathy hospital in Salem, Tamil Nadu, founded in 1995 by Siddha physician Dr. P. Ravi. It has three branches in the city: 2nd Agraharam, Junction and Thiruvagoundanur Bypass."
      tamil="சேலத்தில் 1995 முதல் இயங்கி வரும் சித்த மருத்துவமனை. சித்த மருத்துவர் டாக்டர் பி. ரவி, BSMS அவர்களிடம் ஆலோசனை பெற +91 96263 61797 என்ற எண்ணை அழைக்கவும்."
      sections={[
        {
          heading: "What is Siddha medicine?",
          paragraphs: [
            "Siddha is a traditional system of medicine that developed in Tamil Nadu. It describes health as a balance of three humours, called vatham, pitham and kapham, and uses herbal and mineral medicines together with diet and daily habits.",
            "In India, Siddha doctors qualify with a BSMS degree (Bachelor of Siddha Medicine and Surgery) and the system comes under the Ministry of Ayush.",
          ],
        },
        {
          heading: "What to expect at a Siddha consultation",
          paragraphs: [
            "The doctor asks about your symptoms, food, sleep and medical history, checks your pulse (naadi) and reviews your reports. You then discuss a plan, which may include medicines, diet advice and a follow-up date.",
            "If you need tests, a scan or care from another specialist, please have it done. Siddha care should not delay urgent treatment.",
          ],
        },
      ]}
      doctor={{
        name: "Dr. P. Ravi",
        href: "/doctors/dr-p-ravi",
        summary:
          "Dr. P. Ravi, BSMS, is a fifth-generation Siddha practitioner with more than 40 years of experience. Dr. Ravi was District Siddha Medical Officer for Salem and Namakkal from 2009 to 2015.",
      }}
      faqs={siddhaFaqs}
      other={{ label: "Homeopathy hospital in Salem", href: "/homeopathy-hospital-salem" }}
    />
  )
}
