import { MapPin, Phone } from "lucide-react"
import { branches, mapUrl } from "@/lib/branches"

/** Name, address, phone and map link for each branch. */
export function BranchList({ heading = "Find a branch near you in Salem" }: { heading?: string }) {
  return (
    <section className="bg-white rounded-xl border p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{heading}</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {branches.map((branch) => (
          <li key={branch.id}>
            <h3 className="font-semibold text-gray-900 mb-1">{branch.name}</h3>
            <p className="text-sm text-gray-600 mb-2">Near {branch.area}</p>
            <address className="not-italic text-sm text-gray-700 mb-3">
              {branch.street}, Salem{branch.postalCode ? ` - ${branch.postalCode}` : ""}, Tamil Nadu
            </address>
            <a href={`tel:${branch.telephone}`} className="flex items-center text-sm text-green-700 hover:underline mb-2">
              <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
              {branch.phoneLabel}
            </a>
            <a
              href={mapUrl(branch)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open map for ${branch.name}`}
              className="flex items-center text-sm text-green-700 hover:underline"
            >
              <MapPin className="h-4 w-4 mr-2" aria-hidden="true" />
              Open in Google Maps
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
