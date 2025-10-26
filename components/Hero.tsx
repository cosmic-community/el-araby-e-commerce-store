export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to El Araby Store
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Discover quality products for every lifestyle
          </p>
          <a
            href="#products"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  )
}