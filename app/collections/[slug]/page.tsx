// app/collections/[slug]/page.tsx
import { getProducts, getCollections } from '@/lib/api'
import { notFound } from 'next/navigation'
import ProductGrid from '@/components/ProductGrid'
import { Product } from '@/types'

export default async function CollectionPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections()
  ])

  const collection = collections.find(c => c.slug === slug)
  
  if (!collection) {
    notFound()
  }

  const filteredProducts = products.filter(product => {
    const productCollections = product.metadata.collections
    if (!productCollections || productCollections.length === 0) {
      return false
    }
    
    return productCollections.some((c: any) => 
      typeof c === 'string' ? c === collection.id : c.id === collection.id
    )
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {collection.metadata.name}
        </h1>
        {collection.metadata.description && (
          <p className="text-xl text-gray-600">
            {collection.metadata.description}
          </p>
        )}
      </div>

      <ProductGrid products={filteredProducts} />
    </div>
  )
}