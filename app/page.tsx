import { getProducts, getCollections } from '@/lib/api'
import ProductGrid from '@/components/ProductGrid'
import Hero from '@/components/Hero'
import CollectionFilter from '@/components/CollectionFilter'

export default async function HomePage() {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections()
  ])

  return (
    <div>
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Our Products</h2>
            <p className="mt-2 text-gray-600">
              Browse our collection of quality products
            </p>
          </div>
          
          <CollectionFilter collections={collections} />
        </div>

        <ProductGrid products={products} />
      </div>
    </div>
  )
}