import { ProductGrid } from "@/components/product-grid"
import { StoreFilters } from "@/components/store-filters"
import { StoreHero } from "@/components/store-hero"
import { pageMetadata } from "@/lib/seo"

// noindex: the products here are placeholders. Remove it once real products and photos are in place.
export const metadata = pageMetadata({
  title: "Herbal Store | Vignesh Hospital Salem",
  description: "Siddha and Homeopathy products from Vignesh Hospital, Salem.",
  path: "/store",
  noindex: true,
})

export default function StorePage() {
  return (
    <article className="min-h-screen bg-gray-50">
      <header>
        <StoreHero />
      </header>
      
      <section className="container mx-auto px-4 py-12" aria-label="Product catalog">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1" aria-label="Product filters">
            <StoreFilters />
          </aside>
          <section className="lg:col-span-3" aria-label="Product grid">
            <ProductGrid />
          </section>
        </div>
      </section>
    </article>
  )
}
