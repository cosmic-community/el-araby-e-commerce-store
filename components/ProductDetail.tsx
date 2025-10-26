'use client'

import { Product } from '@/types'
import { useState } from 'react'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const images = product.metadata.product_images || []
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        {images.length > 0 && (
          <>
            <div className="aspect-w-4 aspect-h-3 bg-gray-200 rounded-lg overflow-hidden mb-4">
              <img
                src={`${images[selectedImage].imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                alt={product.metadata.name}
                className="w-full h-96 object-cover"
                width="600"
                height="450"
              />
            </div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index 
                        ? 'border-blue-600' 
                        : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={`${image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                      alt={`${product.metadata.name} ${index + 1}`}
                      className="w-full h-24 object-cover"
                      width="100"
                      height="100"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {product.metadata.name}
        </h1>
        
        <div className="flex items-center gap-4 mb-6">
          <span className="text-4xl font-bold text-blue-600">
            ${product.metadata.price.toFixed(2)}
          </span>
          
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
            product.metadata.in_stock 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.metadata.in_stock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div 
          className="prose prose-lg mb-8"
          dangerouslySetInnerHTML={{ __html: product.metadata.description }}
        />

        <button
          disabled={!product.metadata.in_stock}
          className={`w-full py-4 px-8 rounded-lg font-semibold text-lg transition-colors ${
            product.metadata.in_stock
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {product.metadata.in_stock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  )
}