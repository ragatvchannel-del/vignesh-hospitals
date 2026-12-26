// Kept separate from the article text so client components can link without bundling every article.
// The old numeric addresses (/blog/1 ...) are redirected to these in next.config.mjs.
export const blogSlugs: Record<string, string> = {
  "1": "natural-remedies-seasonal-allergies",
  "2": "homeopathy-chronic-digestive-issues",
  "3": "winter-wellness-immunity-traditional-herbs",
  "4": "managing-arthritis-pain-naturally",
  "5": "womens-health-hormonal-balance",
  "6": "stress-mental-health-traditional-approaches",
}

export const blogPath = (id: string) => `/blog/${blogSlugs[id]}`
