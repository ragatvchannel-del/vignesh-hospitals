// The one list of branches used by the structured data, FAQs and location sections.
// Keep in step with the contact page. Coordinates are the pins of the maps embedded there.
export interface Branch {
  id: string
  name: string
  area: string
  street: string
  postalCode?: string
  /** E.164, for tel: links and structured data */
  telephone: string
  phoneLabel: string
  latitude: number
  longitude: number
}

export const branches: Branch[] = [
  {
    id: "agraharam",
    name: "Vignesh Hospital - 2nd Agraharam (Main Branch)",
    area: "2nd Agraharam and Salem Town",
    street: "No 220/135, 2nd Agraharam",
    postalCode: "636001",
    telephone: "+919487161797",
    phoneLabel: "+91 94871 61797",
    latitude: 11.6583909,
    longitude: 78.1674673,
  },
  {
    id: "junction",
    name: "Vignesh Hospital - Junction",
    area: "Salem Junction",
    street: "Opposite Police Station, above Siva Coffee Bar, Junction",
    telephone: "+919616213713",
    phoneLabel: "+91 96162 13713",
    latitude: 11.6709773,
    longitude: 78.1161014,
  },
  {
    id: "ruthra-clinic",
    name: "Ruthra Clinic (Unit of Vignesh Hospital)",
    area: "Thiruvagoundanur Bypass",
    street: "1st Floor, GV Complex, near Sarathy Hotel, Thiruvagoundanur Bypass",
    postalCode: "636005",
    telephone: "+919682926829",
    phoneLabel: "+91 96829 26829",
    latitude: 11.6678995,
    longitude: 78.1240007,
  },
]

export const mapUrl = ({ latitude, longitude }: Branch) =>
  `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
