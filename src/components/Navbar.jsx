import React, { useEffect, useState } from 'react'
import { assets } from "../assets/assets"
import { Menu, X } from 'lucide-react'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  // Disable background scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [menuOpen])

  return (
    <div className='absolute top-0 left-0 w-full z-20'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt="logo" className='w-28 md:w-32' />

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-7 text-white'>
          <a href="#Header" className='cursor-pointer hover:text-gray-400 transition-colors'>Home</a>
          <a href="#About" className='cursor-pointer hover:text-gray-400 transition-colors'>About</a>
          <a href="#Project" className='cursor-pointer hover:text-gray-400 transition-colors'>Project</a>
          <a href="#Testimonials" className='cursor-pointer hover:text-gray-400 transition-colors'>Testimonials</a>
        </ul>

        <button className='hidden md:block bg-white text-black px-8 py-2 rounded-full active:scale-95 transition-transform'>
          Sign Up
        </button>

        {/* Mobile Menu Button */}
        <div className='md:hidden text-white cursor-pointer z-30' onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Overlay (Dim background when menu opens) */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ease-in-out md:hidden
        ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden fixed right-5 top-16 flex flex-col items-start gap-6 py-6 px-8 
        backdrop-blur-lg bg-white/15 text-white shadow-xl rounded-2xl transition-all duration-500 ease-in-out 
        origin-top-right transform z-30
        ${menuOpen ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-90 -translate-x-5 pointer-events-none'}`}
      >
        <a href="#Header" className='hover:text-gray-300 transition-colors' onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#About" className='hover:text-gray-300 transition-colors' onClick={() => setMenuOpen(false)}>About</a>
        <a href="#Project" className='hover:text-gray-300 transition-colors' onClick={() => setMenuOpen(false)}>Project</a>
        <a href="#Testimonials" className='hover:text-gray-300 transition-colors' onClick={() => setMenuOpen(false)}>Testimonials</a>
        <button className='bg-white text-black px-8 py-2 rounded-full active:scale-95 transition-transform' onClick={() => setMenuOpen(false)}>
          Sign Up
        </button>
      </div>
    </div>
  )
}

export default Navbar
