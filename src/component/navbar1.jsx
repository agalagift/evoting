import React from 'react'
import { Link } from 'react-router-dom'

const Navbar1 = () => {
  return (
    <div>
      <nav className="bg-[#1E3A8A] text-white shadow-md fixed top-0 left-0 right-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          VoteSecure
        </h1>

        {/* Navigation Links */}
        <div className="flex space-x-8 items-center">
          <Link to="/" className="hover:text-gray-200 transition">
            Home
          </Link>
          <Link to="/candidates" className="hover:text-gray-200 transition">
            Candidates
          </Link>
          <Link to="/result" className="hover:text-gray-200 transition">
            Results
          </Link>
         

          {/* Buttons */}
        <Link to="/signup">
        
          <button className="bg-white text-[#1E3A8A] px-4 py-2 rounded-lg font-semibold hover:bg-[#3B82F6] hover:text-white transition duration-300">
          <strong>
           SignUp
          </strong></button>
        </Link>
        <Link to="/vote">
          <button className=" border-2 border-white px-4 py-2 rounded-lg hover:bg-white hover:text-[#1E3A8A] transition"><strong>
            Vote
          </strong></button>
        </Link>
        </div>
      </div>
    </nav>
    </div>
  )
}

export default Navbar1
