import { DoctorProfile } from "@/components/doctors/doctor-profile"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo"
import { doctorSchema } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: "Dr. R. Ragavendra Balaji, MD | Homeopathy Doctor in Salem",
  description:
    "Dr. R. Ragavendra Balaji, BHMS, MD (Homeopathy), M.Sc Psychology, sees patients at Vignesh Hospital, Salem. 15+ years of experience. View profile and book.",
  path: "/doctors/dr-ragavendra-balaji",
  image: { url: "/images/ragavendra-balaji.jpeg", alt: "Dr. R. Ragavendra Balaji, homeopathy doctor in Salem", width: 830, height: 1024 },
})

const doctorData = {
  id: "dr-ragavendra-balaji",
  name: "Dr. R. Ragavendra Balaji",
  title: "BHMS, MD (Homeopathy), M.Sc Psychology",
  specialization: "Siddha & Homeopathy Physician",
  experience: "15+ Years",
  location: "Salem, Tamil Nadu",
  clinic: "Vignesh Hospital",
  consultationFee: "₹200",
  whatsappNumber: "+919626361797",
  image: "/images/ragavendra-balaji.jpeg", // ✅ fixed image path
  rating: 4.8,
  totalPatients: "10,000+",
  successRate: "95%",
  qualifications: [
    {
      degree: "BHMS",
      fullForm: "Bachelor of Homeopathic Medicine and Surgery",
      university: "Tamil Nadu Dr. M.G.R. Medical University",
      year: "2008",
    },
    {
      degree: "MD (Homeopathy)",
      fullForm: "Doctor of Medicine in Homeopathy",
      university: "Tamil Nadu Dr. M.G.R. Medical University",
      year: "2012",
    },
    {
      degree: "M.Sc Psychology",
      fullForm: "Master of Science in Psychology",
      university: "Bharathiar University",
      year: "2015",
    },
  ],
  specializations: {
    "Chronic Diseases": [
      "Diabetes Management",
      "Hypertension Control",
      "Arthritis & Joint Pain",
      "Thyroid Disorders",
      "Kidney Stone Treatment",
      "Liver Disorders",
      "Respiratory Issues",
      "Digestive Problems",
    ],
    "Mental Health": [
      "Depression & Anxiety",
      "Stress Management",
      "Sleep Disorders",
      "Behavioral Issues",
      "Addiction Recovery",
      "PTSD Treatment",
      "Panic Disorders",
      "Mood Disorders",
    ],
    "Women's Health": [
      "PCOS/PCOD Treatment",
      "Menstrual Disorders",
      "Fertility Enhancement",
      "Pregnancy Care",
      "Menopause Management",
      "Hormonal Imbalance",
      "Reproductive Health",
      "Lactation Support",
    ],
  },
  treatmentSystems: [
    "Classical Homeopathy",
    "Siddha Medicine",
    "Constitutional Treatment",
    "Miasmatic Prescribing",
    "Psychological Counseling",
    "Lifestyle Medicine",
    "Nutritional Therapy",
    "Mind-Body Healing",
  ],
  clinicDetails: {
    name: "Vignesh Hospital - Salem Main Branch",
    address: "No 220/135, 2ND AGRAHARA, SALEM - 636001.",
    timings: {
      weekdays: "Monday to Saturday: 9:00 AM - 1:00 PM, 4:00 PM - 8:00 PM",
      sunday: "Sunday: 9:00 AM - 1:00 PM (Emergency Only)",
    },
  },
  highlights: [
    "29 Years Hospital Experience",
    "10,000+ Patients Treated",
    "95% Success Rate",
    "Chronic Disease Specialist",
    "Mental Health Expert",
    "Fertility Specialist",
    "Award-Winning Doctor",
    "Research Publications",
  ],
  platforms: [
    "Practo",
    "Justdial",
    "Google My Business",
    "Hospital Website",
    "WhatsApp Consultation",
    "Telemedicine Available",
  ],
}

export default function DoctorProfilePage() {
  return (
    <>
      <JsonLd data={doctorSchema(doctorData)} />
      <div className="container mx-auto px-4 pt-6 -mb-6">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Doctors", path: "/doctors" },
            { name: doctorData.name, path: `/doctors/${doctorData.id}` },
          ]}
        />
      </div>
      <DoctorProfile doctor={doctorData} />
    </>
  )
}
