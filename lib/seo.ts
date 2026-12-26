import type { Metadata } from "next"

/** The one address the site is served on. Canonicals, sitemap and structured data all use it. */
export const SITE_URL = "https://www.vigneshhospitals.com"
export const SITE_NAME = "Vignesh Siddha and Homeopathy Hospital"

const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Vignesh Siddha and Homeopathy Hospital, Salem",
}

export const absoluteUrl = (path = "/") => (path === "/" ? SITE_URL : encodeURI(`${SITE_URL}${path}`))

interface PageMetadataOptions {
  /** Full title as shown in search results. Aim for 60 characters or fewer. */
  title: string
  /** Aim for 160 characters or fewer. */
  description: string
  path: string
  image?: { url: string; alt: string; width?: number; height?: number }
  article?: { publishedTime: string; author: string; tags: string[] }
  /** Keep the page out of search results. */
  noindex?: boolean
}

export function pageMetadata({ title, description, path, image, article, noindex }: PageMetadataOptions): Metadata {
  const images = [image ?? OG_IMAGE]
  const shared = { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", images }

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          authors: [article.author],
          tags: article.tags,
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
