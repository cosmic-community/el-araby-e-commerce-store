'use client'

import { Collection } from '@/types'
import { useRouter, usePathname } from 'next/navigation'

interface CollectionFilterProps {
  collections: Collection[]
}

export default function CollectionFilter({ collections }: CollectionFilterProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleCollectionChange = (slug: string) => {
    if (slug === 'all') {
      router.push('/')
    } else {
      router.push(`/collections/${slug}`)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="collection-filter" className="text-sm font-medium text-gray-700">
        Filter by:
      </label>
      <select
        id="collection-filter"
        className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => handleCollectionChange(e.target.value)}
        value={pathname === '/' ? 'all' : pathname.split('/').pop()}
      >
        <option value="all">All Products</option>
        {collections.map((collection) => (
          <option key={collection.id} value={collection.slug}>
            {collection.metadata.name}
          </option>
        ))}
      </select>
    </div>
  )
}