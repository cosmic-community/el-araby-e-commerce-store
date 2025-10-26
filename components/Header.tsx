import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              El Araby Store
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Products
            </Link>
            <Link 
              href="/collections/new-arrivals" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              New Arrivals
            </Link>
            <Link 
              href="/collections/summer-essentials" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Summer Essentials
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}