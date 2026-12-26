/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Old numeric blog addresses -> readable ones (see lib/blog-slugs.ts)
    const posts = {
      1: "natural-remedies-seasonal-allergies",
      2: "homeopathy-chronic-digestive-issues",
      3: "winter-wellness-immunity-traditional-herbs",
      4: "managing-arthritis-pain-naturally",
      5: "womens-health-hormonal-balance",
      6: "stress-mental-health-traditional-approaches",
    }
    return [
      ...Object.entries(posts).map(([id, slug]) => ({
        source: `/blog/${id}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
    ]
  },
}

export default nextConfig
