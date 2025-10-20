import React, { useState } from 'react'
import { assets } from '../assets/assets'

function Footer() {

  const [email, setEmail] = useState('')

  const emailHandler = (e) => {
    e.preventDefault()

    if (!email) {
      alert('Please enter your email!')
      return
    }

    // You can send email to backend here (optional)
    console.log('Subscribed:', email)

    alert('Thanks for subscribing!')
    setEmail('') // ✅ Clears input field
  }

  return (
    <footer className="bg-gradient-to-b from-[#0B1120] to-[#101A33] text-gray-400">
      {/* Top Section */}
      <div className="container mx-auto px-6 md:px-20 lg:px-32 py-16 grid md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Left Section - Logo + Text */}
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-4">
            <div>
              <img src={assets.logo} alt="Logo" className="w-25 h-25 cursor-pointer" />
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Building your dream home made simple — explore, buy, and invest with confidence through Estate.
          </p>
        </div>

        {/* Center Section - Company Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
          <ul className="space-y-2">
            <li><a href="#Header" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="#About" className="hover:text-blue-400 transition">About us</a></li>
            <li><a href="#Contact" className="hover:text-blue-400 transition">Contact us</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Privacy policy</a></li>
          </ul>
        </div>

        {/* Right Section - Newsletter */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white font-semibold mb-4 text-lg">
            Subscribe to our newsletter
          </h3>
          <p className="text-sm mb-4 leading-relaxed max-w-xs">
            Get the latest updates, tips, and property insights directly in your inbox.
          </p>

          {/* Newsletter Form */}
          <form 
            onSubmit={emailHandler}
            className="flex items-center bg-[#141B2D] rounded-full overflow-hidden w-full max-w-xs border border-gray-700 focus-within:border-blue-500 transition"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent px-4 py-2 text-sm text-gray-300 outline-none"
            />
            <button 
              type='submit' 
              className="bg-blue-600 text-white px-5 py-2 text-sm hover:bg-blue-700 active:scale-95 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
        © 2025 Estate. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
