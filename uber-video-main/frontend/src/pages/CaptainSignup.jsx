import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CaptainDataContext } from '../context/CapatainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainSignup = () => {
  const navigate = useNavigate()

  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')
  const [ firstName, setFirstName ] = useState('')
  const [ lastName, setLastName ] = useState('')

  const [ vehicleColor, setVehicleColor ] = useState('')
  const [ vehiclePlate, setVehiclePlate ] = useState('')
  const [ vehicleCapacity, setVehicleCapacity ] = useState('')
  const [ vehicleType, setVehicleType ] = useState('')

  const { captain, setCaptain } = React.useContext(CaptainDataContext)

  const submitHandler = async (e) => {
    e.preventDefault()
    const captainData = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/register`, captainData)

      if (response.status === 201) {
        const data = response.data
        setCaptain(data.captain)
        localStorage.setItem('token', data.token)
        navigate('/captain-home')
      }
    } catch (err) {
      console.error(err)
    }

    setEmail('')
    setFirstName('')
    setLastName('')
    setPassword('')
    setVehicleColor('')
    setVehiclePlate('')
    setVehicleCapacity('')
    setVehicleType('')
  }

  return (
    <div className='p-7 min-h-screen flex flex-col justify-between bg-stone-50 animate-fade-in'>
      <div>
        <img className='w-20 mb-6 drop-shadow-md' src="https://www.svgrepo.com/show/505031/uber-driver.svg" alt="Captain Logo" />

        <form onSubmit={submitHandler} className='bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100'>
          <h2 className='text-2xl font-outfit font-bold mb-6 text-uber-dark'>Register as a Captain</h2>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's our Captain's name?</label>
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
            <label className='block text-sm font-medium text-gray-700 mb-2'>What's our Captain's email?</label>
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
              type="email"
              placeholder='email@example.com'
            />
          </div>

          <div className='mb-5'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Enter Password</label>
            <input
              className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-full text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required type="password"
              placeholder='••••••••'
            />
          </div>

          <div className='mb-7'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>Vehicle Information</label>
            <div className='flex gap-4 mb-4'>
              <input
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                type="text"
                placeholder='Vehicle Color'
                value={vehicleColor}
                onChange={(e) => setVehicleColor(e.target.value)}
              />
              <input
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                type="text"
                placeholder='Vehicle Plate'
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value)}
              />
            </div>
            <div className='flex gap-4'>
              <input
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                type="number"
                placeholder='Vehicle Capacity'
                value={vehicleCapacity}
                onChange={(e) => setVehicleCapacity(e.target.value)}
              />
              <select
                required
                className='bg-stone-50 border border-gray-200 rounded-xl px-4 py-3 w-1/2 text-base text-gray-600 focus:outline-none focus:ring-2 focus:ring-uber-dark transition-all duration-200'
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="" disabled>Vehicle Type</option>
                <option value="car">Car</option>
                <option value="auto">Auto</option>
                <option value="moto">Moto</option>
              </select>
            </div>
          </div>

          <button
            className='bg-uber-dark text-white font-semibold rounded-xl px-4 py-3 w-full text-lg hover:bg-black hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5'
          >
            Register Captain
          </button>

          <p className='text-center mt-6 text-sm text-gray-600'>
            Already have an account? <Link to='/captain-login' className='text-blue-600 font-medium hover:underline'>Login here</Link>
          </p>
        </form>
      </div>
      
      <div className='pb-4 mt-6'>
        <p className='text-xs leading-tight text-gray-500 text-center max-w-xs mx-auto'>
          This site is protected by reCAPTCHA and the <span className='underline font-medium cursor-pointer'>Google Privacy Policy</span> and <span className='underline font-medium cursor-pointer'>Terms of Service apply</span>.
        </p>
      </div>
    </div>
  )
}

export default CaptainSignup