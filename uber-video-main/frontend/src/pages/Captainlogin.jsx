import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CapatainContext'

const Captainlogin = () => {
  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')

  const { captain, setCaptain } = React.useContext(CaptainDataContext)
  const navigate = useNavigate()

  const submitHandler = async (e) => {
    e.preventDefault();
    const captain = {
      email: email,
      password
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`, captain)

      if (response.status === 200) {
        const data = response.data
        setCaptain(data.captain)
        localStorage.setItem('token', data.token)
        navigate('/captain-home')
      }
    } catch (err) {
      console.error(err)
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between bg-stone-50 animate-fade-in'>
      <div>
        <img className='w-20 mb-6 drop-shadow-md' src="https://www.svgrepo.com/show/505031/uber-driver.svg" alt="Captain Logo" />

        <form onSubmit={submitHandler} className='bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100'>
          <h2 className='text-2xl font-outfit font-bold mb-6 text-uber-dark'>Welcome Captain</h2>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's your email?</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
              type="email"
              placeholder='email@example.com'
            />
          </div>

          <div className='mb-7'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Enter Password</label>
            <input
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required type="password"
              placeholder='••••••••'
            />
          </div>

          <button
            className='bg-uber-dark text-white font-semibold rounded-xl px-4 py-3 w-full text-lg hover:bg-black hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
          >
            Login
          </button>

          <p className='text-center mt-6 text-sm text-gray-600'>
            Join a fleet? <Link to='/captain-signup' className='text-blue-600 font-medium hover:underline'>Register as a Captain</Link>
          </p>
        </form>
      </div>
      <div className='pb-4'>
        <Link
          to='/login'
          className='bg-[#d5622d] text-white font-semibold rounded-xl px-4 py-3 w-full text-lg flex items-center justify-center hover:bg-[#c45624] hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
        >
          Sign in as User
        </Link>
      </div>
    </div>
  )
}

export default Captainlogin