import type { MetadataRoute } from "next"
import { blogPosts } from "@/lib/blog-posts"
import { blogPath } from "@/lib/blog-slugs"
import { absoluteUrl } from "@/lib/seo"
import { treatments } from "@/lib/treatments"

// /store and /gallery are left out while they show placeholder content (they are also noindex).
const pages = [
  "/",
  "/about",
  "/siddha-hospital-salem",
  "/homeopathy-hospital-salem",
  "/treatments",
  "/doctors",
  "/doctors/dr-ragavendra-balaji",
  "/doctors/dr-p-ravi",
  "/blog",
  "/contact",
  "/appointment",
  "/privacy",
  "/terms",
  "/refunds",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...treatments.map(({ slug }) => ({ url: absoluteUrl(`/treatments/${slug}`) })),
    ...Object.values(blogPosts).map((post) => ({ url: absoluteUrl(blogPath(post.id)), lastModified: post.date })),
  ]
}
