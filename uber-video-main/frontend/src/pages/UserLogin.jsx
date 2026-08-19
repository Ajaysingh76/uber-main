import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const { user, setUser } = useContext(UserDataContext)
  const navigate = useNavigate()

  const submitHandler = async (e) => {
    e.preventDefault();

    const userData = {
      email: email,
      password: password
    }

    try {
      setError('')
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, userData)

      if (response.status === 200) {
        const data = response.data
        setUser(data.user)
        localStorage.setItem('token', data.token)
        navigate('/home')
      }
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Something went wrong. Make sure the backend server is running.')
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between bg-stone-50 animate-fade-in'>
      <div>
        <img className='w-16 mb-10 drop-shadow-md' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="Uber Logo" />

        <form onSubmit={submitHandler} className='bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100'>
          <h2 className='text-2xl font-outfit font-bold mb-6 text-uber-dark'>Welcome back</h2>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's your email?</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark focus:border-transparent transition-all duration-200'
              type="email"
              placeholder='name@example.com'
            />
          </div>

          <div className='mb-7'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Enter Password</label>
            <input
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark focus:border-transparent transition-all duration-200'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required type="password"
              placeholder='••••••••'
            />
          </div>

          {error && (
            <div className='mb-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3'>
              {error}
            </div>
          )}

          <button
            className='bg-uber-dark text-white font-semibold rounded-xl px-4 py-3 w-full text-lg hover:bg-black hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
          >
            Login
          </button>

          <p className='text-center mt-6 text-sm text-gray-600'>
            New here? <Link to='/signup' className='text-blue-600 font-medium hover:underline'>Create new Account</Link>
          </p>
        </form>
      </div>
      <div className='pb-4'>
        <Link
          to='/captain-login'
          className='bg-uber-success text-white font-semibold rounded-xl px-4 py-3 w-full text-lg flex items-center justify-center hover:bg-[#0e9d55] hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
        >
          Sign in as Captain
        </Link>
      </div>
    </div>
  )
}

export default UserLogin