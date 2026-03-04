import React from 'react'

const blog = () => {
  return (
   
      <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            StyleByVee Blog
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest fashion trends, styling tips,
            and behind-the-scenes stories from StyleByVee.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Blog Card 1 */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
              alt="Fashion Trend"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Top Fashion Trends This Season
              </h2>
              <p className="text-gray-600 mb-4">
                Discover the must-have pieces and colors dominating
                this season’s fashion world.
              </p>
              <button className="text-black font-medium hover:underline">
                Read More →
              </button>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
              alt="Styling Tips"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                How to Style Casual Wear Elegantly
              </h2>
              <p className="text-gray-600 mb-4">
                Learn simple styling techniques to elevate your
                everyday outfits effortlessly.
              </p>
              <button className="text-black font-medium hover:underline">
                Read More →
              </button>
            </div>
          </div>

          {/* Blog Card 3 */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <img
              src="https://images.unsplash.com/photo-1495121605193-b116b5b09a73"
              alt="Behind the Brand"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Behind the Scenes at StyleByVee
              </h2>
              <p className="text-gray-600 mb-4">
                Take a closer look at our creative process and
                what inspires our latest collections.
              </p>
              <button className="text-black font-medium hover:underline">
                Read More →
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
   
  )
}

export default blog
