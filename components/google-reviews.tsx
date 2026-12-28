import { ExternalLink, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GOOGLE_REVIEWS_URL, googleRating, googleReviews, type GoogleReview } from "@/lib/google-reviews"

// The row is repeated so it fills wide screens. The animation in globals.css (.reviews-track)
// moves it left by exactly one copy, so this number must match the one used there.
const COPIES = 4

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="flex h-full w-72 sm:w-80 flex-col rounded-2xl border border-white/70 bg-white/50 p-5 text-left shadow-lg backdrop-blur-md">
      <div className="mb-3 flex" role="img" aria-label={`${review.stars} out of 5 stars`}>
        {Array.from({ length: review.stars }, (_, i) => (
          <Star key={i} className="h-4 w-4 fill-current text-yellow-500" aria-hidden="true" />
        ))}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-gray-800">{review.text}</blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="block font-semibold text-gray-900">{review.name}</span>
        <span className="text-gray-600">Google review</span>
      </figcaption>
    </figure>
  )
}

/** Slowly moving cards with real Google reviews, and a button to all of them. */
export function GoogleReviews() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-green-100 via-emerald-50 to-blue-100 py-16">
      <div className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-green-300/40 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-10 bottom-10 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl" aria-hidden="true" />

      <div className="relative">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">What patients say on Google</h2>
          <p className="text-lg text-gray-700">
            <Star className="mr-1 inline h-5 w-5 fill-current align-text-bottom text-yellow-500" aria-hidden="true" />
            <strong>{googleRating.score}</strong> out of 5 from {googleRating.count} Google reviews ({googleRating.asOf})
          </p>
        </div>

        <div className="reviews-viewport my-10">
          <div className="reviews-track">
            {Array.from({ length: COPIES }, (_, copy) => (
              <ul key={copy} className="reviews-copy" aria-hidden={copy > 0 || undefined}>
                {googleReviews.map((review) => (
                  <li key={review.name} className="mr-5">
                    <ReviewCard review={review} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 text-center">
          <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
              See all Google reviews
              <ExternalLink className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
          <p className="mt-4 text-sm text-gray-600">A selection of 5-star reviews. Read all of them on Google.</p>
        </div>
      </div>
    </div>
  )
}
