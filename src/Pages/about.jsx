import React from 'react'

const About = () => {
  return (
   
      <div className="min-h-screen mt-15 bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-purple-900 mb-4">
            About StyleByVee
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            StyleByVee is a fashion brand dedicated to creating timeless,
            elegant, and confidence-boosting outfits for modern individuals
            who love to stand out with simplicity and class.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
              alt="Fashion Model"
              className="rounded-2xl shadow-lg w-full object-cover h-\[400px]"
            />
          </div>

          {/* Text Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 mb-4">
              Founded with passion and creativity, StyleByVee was built to
              redefine everyday fashion. We believe that clothing is more than
              fabric — it is a form of self-expression.
            </p>
            <p className="text-gray-600 mb-4">
              Our collections are carefully designed with quality materials,
              attention to detail, and a focus on comfort and elegance.
            </p>
            <p className="text-gray-600">
              At StyleByVee, we don’t just create outfits — we create
              confidence.
            </p>

            <button className="mt-6 bg-purple-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300">
              Explore Collection
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
   
export default About
