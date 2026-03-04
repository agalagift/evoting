import React from 'react'
import{Link} from 'react-router-dom'
const Nav = () => {
  return (
    <div className='flex bg-white text-black justify-between inset-shadow-sm px-30 h-20 fixed top-0 left-0 right-0'>
      <div className='flex  items-center w-40 h-20 aspect-square object-contain '>
        <Link to="/">
          <img src="https://xtratheme.com/elementor/agency-2/wp-content/uploads/sites/51/2021/01/xtra-agency-logo.png" alt="Creative agency Word press theme" />
        </Link>
      
      </div>
      <div className='flex  text-lg gap-9 justify-center items-center  font-medium '>
       <Link to="/about" className="hover:animate-bounce inline-block">ABOUT</Link>
        <Link to="/services" className="hover:animate-bounce inline-block">SERVICES</Link>
        <Link to="/projects" className="hover:animate-bounce inline-block">PROJECTS</Link>
        <Link to="/pages" className="hover:animate-bounce inline-block">PAGES</Link>
        <Link to="/blog" className="hover:animate-bounce inline-block">BLOG</Link>
        <Link to="/contact" className="hover:animate-bounce inline-block">CONTACT</Link>



      </div>
    </div>
  )
}

export default Nav
