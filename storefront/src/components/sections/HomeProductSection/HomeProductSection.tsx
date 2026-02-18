import { HomeProductsGrid } from "@/components/organisms/HomeProductsGrid/HomeProductsGrid"
import { Product } from "@/types/product"

export const HomeProductSection = async ({
  heading,
  locale = process.env.NEXT_PUBLIC_DEFAULT_REGION || "pl",
  products = [],
  home = false,
}: {
  heading: string
  locale?: string
  products?: Product[]
  home?: boolean
}) => {
  return (
    <section className="py-8 w-full">
      <h2 className="mb-6 heading-lg font-bold tracking-tight uppercase">
        {heading}
      </h2>

      {/* Dense grid default (carousel can be reintroduced later if needed) */}
      <HomeProductsGrid locale={locale} limit={home ? 12 : products.length || 12} />
    </section>
  )
}
