// app/products/[slug]/page.tsx
import { getProduct, getReviewsForProduct } from '@/lib/api'
import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'
import ReviewsList from '@/components/ReviewsList'

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsForProduct(product.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ProductDetail product={product} />
      
      {reviews.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Customer Reviews
          </h2>
          <ReviewsList reviews={reviews} />
        </div>
      )}
    </div>
  )
}