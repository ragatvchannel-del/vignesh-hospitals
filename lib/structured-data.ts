import { branches, mapUrl, type Branch } from "@/lib/branches"
import type { Faq } from "@/lib/faqs"
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo"

const HOSPITAL_ID = `${SITE_URL}/#hospital`

const postalAddress = (street: string, postalCode?: string) => ({
  "@type": "PostalAddress",
  streetAddress: street,
  addressLocality: "Salem",
  addressRegion: "Tamil Nadu",
  ...(postalCode ? { postalCode } : {}),
  addressCountry: "IN",
})

const location = (branch: Branch) => ({
  address: postalAddress(branch.street, branch.postalCode),
  geo: { "@type": "GeoCoordinates", latitude: branch.latitude, longitude: branch.longitude },
  hasMap: mapUrl(branch),
})

export const hospitalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": HOSPITAL_ID,
      name: SITE_NAME,
      alternateName: ["Vignesh Hospital", "Vignesh Multi Speciality Hospital"],
      url: SITE_URL,
      logo: absoluteUrl("/icon-512.png"),
      image: absoluteUrl("/images/og-image.jpg"),
      telephone: "+919626361797",
      email: "vigneshospital@gmail.com",
      foundingDate: "1995",
      ...location(branches[0]),
      areaServed: [
        { "@type": "City", name: "Salem" },
        { "@type": "AdministrativeArea", name: "Salem district, Tamil Nadu" },
      ],
      knowsAbout: ["Siddha medicine", "Homeopathy"],
      sameAs: [
        "https://www.facebook.com/vigneshhospital",
        "https://instagram.com/vigneshospital",
        "https://www.youtube.com/@Dr.Ragavendrabalaji",
      ],
      department: branches.map((branch) => ({
        "@type": "MedicalClinic",
        "@id": `${SITE_URL}/#${branch.id}`,
        name: branch.name,
        url: absoluteUrl("/contact"),
        image: absoluteUrl("/images/og-image.jpg"),
        telephone: branch.telephone,
        ...location(branch),
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Vignesh Hospital",
      alternateName: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": HOSPITAL_ID },
    },
  ],
}

export interface Crumb {
  name: string
  path: string
}

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
})

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
})

interface DoctorSchemaInput {
  id: string
  name: string
  specialization: string
  image: string
  qualifications: { degree: string; fullForm: string }[]
}

export const doctorSchema = (doctor: DoctorSchemaInput) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": `${absoluteUrl(`/doctors/${doctor.id}`)}#person`,
    name: doctor.name,
    jobTitle: doctor.specialization,
    image: absoluteUrl(doctor.image),
    url: absoluteUrl(`/doctors/${doctor.id}`),
    hasCredential: doctor.qualifications.map((q) => ({
      "@type": "EducationalOccupationalCredential",
      name: `${q.degree} - ${q.fullForm}`,
    })),
    worksFor: { "@id": HOSPITAL_ID },
  },
})

const doctorPaths: Record<string, string> = {
  "Dr. P. Ravi": "/doctors/dr-p-ravi",
  "Dr. R. Ragavendra Balaji": "/doctors/dr-ragavendra-balaji",
}

interface ArticleSchemaInput {
  title: string
  excerpt: string
  image: string
  author: string
  date: string
  category: string
  tags: string[]
}

export const articleSchema = (post: ArticleSchemaInput, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt,
  image: absoluteUrl(post.image),
  datePublished: post.date,
  articleSection: post.category,
  keywords: post.tags.join(", "),
  inLanguage: "en-IN",
  mainEntityOfPage: absoluteUrl(path),
  author: {
    "@type": "Person",
    name: post.author,
    ...(doctorPaths[post.author] ? { url: absoluteUrl(doctorPaths[post.author]) } : {}),
  },
  publisher: { "@id": HOSPITAL_ID, "@type": "MedicalClinic", name: SITE_NAME, url: SITE_URL },
})
