import { listProducts } from "@/lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { ProductCard } from "../ProductCard/ProductCard"

export const HomeProductsGrid = async ({
  locale,
  limit = 12,
}: {
  locale: string
  limit?: number
}) => {
  const {
    response: { products },
  } = await listProducts({
    countryCode: locale,
    queryParams: {
      limit,
      order: "created_at",
    },
    forceCache: false,
  })

  if (!products?.length) return null

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2 sm:gap-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          api_product={product as HttpTypes.StoreProduct}
          className="min-w-0 w-full lg:w-full"
        />
      ))}
    </div>
  )
}
