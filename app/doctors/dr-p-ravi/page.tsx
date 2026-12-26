import { DoctorProfile } from "@/components/doctors/doctor-profile"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo"
import { doctorSchema } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: "Dr. P. Ravi, BSMS | Siddha Doctor in Salem",
  description:
    "Dr. P. Ravi, BSMS, is the founder of Vignesh Siddha Hospital, Salem, and a former District Siddha Medical Officer with 40+ years of experience. Book a visit.",
  path: "/doctors/dr-p-ravi",
  image: { url: "/images/dad.jpeg", alt: "Dr. P. Ravi, Siddha doctor in Salem", width: 1113, height: 1600 },
})

const doctorData = {
  id: "dr-p-ravi",
  name: "Dr. P. Ravi",
  title: "BSMS, DSMO (Retired)",
  specialization: "Fifth-Generation Siddha Practitioner",
  experience: "40+ Years",
  location: "Salem, Tamil Nadu",
  clinic: "Vignesh Siddha Hospital",
  consultationFee: "₹200",
  whatsappNumber: "+919626361797",
  image: "/images/dad.jpeg",
  rating: 4.9,
  totalPatients: "50,000+",
  successRate: "98%",
  qualifications: [
    {
      degree: "BSMS",
      fullForm: "Bachelor of Siddha Medicine and Surgery",
      university: "Government Siddha Medical College, Palayamkottai",
      year: "1981",
    },
    {
      degree: "DSMO",
      fullForm: "District Siddha Medical Officer",
      description: "For Salem & Namakkal districts",
      year: "2009-2015",
    },
  ],
  specializations: {
    "Traditional Siddha": [
      "Panchakarma Therapies",
      "Detoxification Treatments",
      "Rasayana Chikitsa",
      "Kayakalpa Therapy",
      "Marma Therapy",
      "Herbal Formulations",
      "Classical Siddha Protocols",
      "Ancient Healing Techniques"
    ],
    "Chronic Conditions": [
      "Arthritis & Joint Disorders",
      "Neurological Conditions",
      "Skin Diseases",
      "Respiratory Ailments",
      "Digestive Disorders",
      "Metabolic Diseases",
      "Autoimmune Conditions",
      "Geriatric Care"
    ],
    "Specialized Care": [
      "Fertility Treatments",
      "Pediatric Care",
      "Women's Health",
      "Men's Health",
      "Post-COVID Recovery",
      "Lifestyle Disorders",
      "Stress Management",
      "Rejuvenation Therapies"
    ],
  },
  treatmentSystems: [
    "Traditional Siddha Medicine",
    "Classical Formulations",
    "Herbal Preparations",
    "Diet & Lifestyle Therapy",
    "Yogic Practices",
    "Detoxification Protocols",
    "Rasayana Treatments",
    "Kayakalpa Therapies"
  ],
  clinicDetails: {
    name: "Vignesh Siddha Hospital",
    address: "No 220/135, 2nd Agraharam, Salem - 636001, Tamil Nadu",
    timings: {
      weekdays: "Monday to Saturday: 8:00 AM - 1:00 PM, 3:00 PM - 7:00 PM",
      sunday: "Sunday: Emergency Only (Prior Appointment)",
    },
    foundingYear: "1995",
  },
  highlights: [
    "Fifth-Generation Siddha Practitioner",
    "40+ Years Clinical Experience",
    "Founder - Vignesh Siddha Hospital",
    "Former District Siddha Medical Officer",
    "50,000+ Patients Treated",
    "98% Success Rate",
    "Traditional Family Healing Legacy",
    "Expert in Classical Siddha Treatments"
  ],
  careerMilestones: [
    "Started medical service in 1984",
    "Established Vignesh Siddha Hospital in 1995",
    "Served as DSMO for Salem & Namakkal (2009-2015)",
    "Worked as Drug Inspector under AYUSH Department",
    "Continuing 5-generation family healing tradition"
  ],
  platforms: [
    "Hospital Website",
    "Google My Business",
    "Justdial",
    "WhatsApp Consultation",
    "Walk-in Appointments"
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
