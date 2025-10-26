import Link from 'next/link'
import { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const firstImage = product.metadata.product_images?.[0]
  const imageUrl = firstImage?.imgix_url || ''

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        {imageUrl && (
          <div className="aspect-w-16 aspect-h-12 bg-gray-200">
            <img
              src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={product.metadata.name}
              className="w-full h-64 object-cover"
              width="400"
              height="300"
            />
          </div>
        )}
        
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {product.metadata.name}
          </h3>
          
          <div className="flex items-center justify-between mt-4">
            <span className="text-2xl font-bold text-blue-600">
              ${product.metadata.price.toFixed(2)}
            </span>
            
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              product.metadata.in_stock 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {product.metadata.in_stock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}