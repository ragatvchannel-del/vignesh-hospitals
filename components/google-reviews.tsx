import { ExternalLink, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

/** Opens the Google listing of the main branch. */
const GOOGLE_LISTING_URL =
  "https://www.google.com/maps/search/?api=1&query=Vignesh+Hospital+2nd+Agraharam+Salem"

/** Sends visitors to the independent reviews on Google instead of quoting patients on the site. */
export function GoogleReviews() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <Star className="h-10 w-10 text-yellow-500 fill-current mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Read our reviews on Google</h2>
        <p className="text-lg text-gray-600 mb-8">
          See what patients say about Vignesh Hospital, Salem on our Google listing. If you have visited us, you can
          share your own experience there too.
        </p>
        <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
          <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer">
            See Google reviews
            <ExternalLink className="h-5 w-5 ml-2" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  )
}
