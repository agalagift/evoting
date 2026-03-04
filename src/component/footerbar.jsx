import React from 'react'
import{Link} from 'react-router-dom'


const Footerbar = () => {
  return (
    <div>
    
    <footer className="bg-blue-950 text-blue-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand *e="text-2xl font-bold text-white">
              VoteSecur/}
          <div>
            <h2 className
            </h2>
            <p className="mt-4 text-sm text-blue-200 leading-relaxed">
              Secure, transparent and reliable online voting platform 
              designed to ensure credibility and equal participation 
              for all eligible voters.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-blue-400 transition duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/vote" className="hover:text-blue-400 transition duration-300">
                  Cast Vote
                </a>
              </li>
              <li>
                <a href="/results" className="hover:text-blue-400 transition duration-300">
                  Results
                </a>
              </li>
              <li>
                <a href="/candidates" className="hover:text-blue-400 transition duration-300">
                  Candidates
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/privacy" className="hover:text-blue-400 transition duration-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-blue-400 transition duration-300">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-blue-400 transition duration-300">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <p className="mt-4 text-sm flex items-center gap-2 text-blue-200">
              <FaEnvelope className="text-blue-400" />
              support@votesecure.com
            </p>

            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="p-2 bg-blue-900 rounded-full hover:bg-blue-700 transition duration-300"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-900 rounded-full hover:bg-blue-700 transition duration-300"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="p-2 bg-blue-900 rounded-full hover:bg-blue-700 transition duration-300"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 mt-10 pt-6 text-center text-sm text-blue-300">
          © {new Date().getFullYear()} VoteSecure. All rights reserved.
        </div>

      </div>
    </footer>

      
    </div>
  )
}

export default Footerbar
