import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { BlogPost } from "@/components/blog-post"
import { BlogSidebar } from "@/components/blog-sidebar"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { JsonLd } from "@/components/json-ld"
import { RelatedPosts } from "@/components/related-posts"
import { blogPosts } from "@/lib/blog-posts"
import { blogPath, blogSlugs } from "@/lib/blog-slugs"
import { pageMetadata } from "@/lib/seo"
import { articleSchema } from "@/lib/structured-data"

interface PageProps {
  params: Promise<{ slug: string }>
}

const getBlogPost = (slug: string) => Object.values(blogPosts).find((post) => blogSlugs[post.id] === slug)

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(blogPosts).map((id) => ({ slug: blogSlugs[id] }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return pageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: blogPath(post.id),
    image: { url: encodeURI(post.image), alt: post.title },
    article: { publishedTime: post.date, author: post.author, tags: post.tags },
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd data={articleSchema(post, blogPath(post.id))} />
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: blogPath(post.id) },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <BlogPost post={post} />
            <div className="mt-12">
              <RelatedPosts currentPostId={post.id} />
            </div>
          </div>
          <div className="lg:col-span-1">
            <BlogSidebar />
          </div>
        </div>
      </div>
    </div>
  )
}
