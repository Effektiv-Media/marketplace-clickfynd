import { HttpTypes } from "@medusajs/types"
import { BaseHit, Hit } from "instantsearch.js"
import { ProductCard } from "@/components/organisms"

interface Props {
  products: Hit<BaseHit>[]
  apiProducts: HttpTypes.StoreProduct[] | null
}

const ProductListingProductsView = ({ products, apiProducts }: Props) => (
  <div className="w-full">
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2 sm:gap-3">
      {products.map((hit) => {
        const apiProduct = apiProducts?.find((p) => p.id === hit.objectID)

        if (!apiProduct) return null

        return (
          <li key={hit.objectID} className="h-full">
            <ProductCard api_product={apiProduct} product={hit} className="h-full" />
          </li>
        )
      })}
    </ul>
  </div>
)

export default ProductListingProductsView
