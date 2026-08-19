import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
    <div className='relative h-screen w-full flex flex-col justify-between overflow-hidden bg-uber-dark'>
      {/* Background Image with Gradient Overlay */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-uber-dark z-10'></div>
        <img 
          src="https://images.unsplash.com/photo-1619059558110-c45be64b73ae?q=80&w=2574&auto=format&fit=crop" 
          alt="Background" 
          className='w-full h-full object-cover animate-pulse-slow scale-105'
        />
      </div>

      {/* Header/Logo */}
      <div className='relative z-20 pt-10 px-8 animate-fade-in'>
        <img className='w-20 drop-shadow-lg filter invert' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="Uber Logo" />
      </div>

      {/* Bottom Content / Glass Card */}
      <div className='relative z-20 pb-10 px-6 animate-slide-up'>
        <div className='backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl'>
          <h2 className='text-4xl font-outfit font-extrabold text-white tracking-tight mb-2'>
            Get Started with <span className='text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white'>Uber</span>
          </h2>
          <p className='text-gray-300 font-inter mb-8 text-sm'>
            Experience premium rides, seamless tracking, and unparalleled comfort.
          </p>
          <Link 
            to='/login' 
            className='group flex items-center justify-center w-full bg-white text-black font-inter font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
          >
            Continue
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Start