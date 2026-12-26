import { pageMetadata } from "@/lib/seo"
import GalleryPageClient from "./GalleryPageClient"

// noindex: the gallery still shows placeholder images. Remove it once real photos are added.
export const metadata = pageMetadata({
  title: "Hospital Photo Gallery | Vignesh Hospital Salem",
  description: "Photos of Vignesh Hospital, Salem: consultation rooms, waiting area, pharmacy and our team.",
  path: "/gallery",
  noindex: true,
})

export default function GalleryPage() {
  return <GalleryPageClient />
}
