import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../context/UserContext'

const UserSignup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const { user, setUser } = useContext(UserDataContext)

  const submitHandler = async (e) => {
    e.preventDefault()
    const newUser = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password
    }

    try {
      setError('')
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, newUser)

      if (response.status === 201) {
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
    setFirstName('')
    setLastName('')
    setPassword('')
  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between bg-stone-50 animate-fade-in'>
      <div>
        <img className='w-16 mb-10 drop-shadow-md' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s" alt="Uber Logo" />

        <form onSubmit={submitHandler} className='bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100'>
          <h2 className='text-2xl font-outfit font-bold mb-6 text-uber-dark'>Create an account</h2>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's your name?</label>
            <div className='flex gap-4'>
              <input
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                type="text"
                placeholder='First name'
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                type="text"
                placeholder='Last name'
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's your email?</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
              type="email"
              placeholder='name@example.com'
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

          {error && (
            <div className='mb-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3'>
              {error}
            </div>
          )}

          <button
            className='bg-uber-dark text-white font-semibold rounded-xl px-4 py-3 w-full text-lg hover:bg-black hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
          >
            Create account
          </button>

          <p className='text-center mt-6 text-sm text-gray-600'>
            Already have an account? <Link to='/login' className='text-blue-600 font-medium hover:underline'>Login here</Link>
          </p>
        </form>
      </div>

      <div className='pb-4'>
        <p className='text-xs leading-tight text-gray-500 text-center max-w-xs mx-auto'>
          This site is protected by reCAPTCHA and the <span className='underline font-medium cursor-pointer'>Google Privacy Policy</span> and <span className='underline font-medium cursor-pointer'>Terms of Service apply</span>.
        </p>
      </div>
    </div>
  )
}

export default UserSignup