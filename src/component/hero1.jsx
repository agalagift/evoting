import React from 'react'
import { Link } from 'react-router-dom'  // Missing this import

const Hero1 = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden mt-18">
      
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
        alt="Online voting"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-[#000000a1]" ></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        
        <h1 className="text-white text-5xl md:text-6xl font-extrabold mb-6">
          Your Voice, Your Vote
        </h1>

        <p className="text-blue-100 text-lg md:text-xl mb-8 max-w-xl">
          Voting made seamless and easy.
        </p>
        <Link to="/vote">
           <button className="bg-[#1E3A8A] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#3B82F6] transition duration-300">
             <strong>Vote Now</strong>
           </button>
        </Link>

      </div>
    </section>
  );
}

export default Hero1