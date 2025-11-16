import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { signupUser } from '../../api/User'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false
  })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    const newErrors = {
      name: !name.trim(),
      email: !email.trim(),
      password: !password.trim()
    }

    setErrors(newErrors)

    if (newErrors.name || newErrors.email || newErrors.password) {
      return
    }

    setIsLoading(true)

    try {
      const response = await signupUser({ name, email, password })
      
      // Check if response is an axios error object
      if (response instanceof Error || response?.response) {
        // Error response from axios
        const errorMessage = response?.response?.data?.message || response?.message || 'Registration failed'
        toast.error(errorMessage)
      } else if (response?.success === false) {
        // Error response from backend (direct error object)
        toast.error(response.message || 'Registration failed')
      } else if (response?.success === true) {
        // Success response
        toast.success(response.message || 'User registered successfully')
        // Redirect to login page after successful signup
        setTimeout(() => {
          navigate('/login')
        }, 1000) // Small delay to show the toast message
      } else {
        toast.error('An unexpected error occurred')
      }
    } catch (error) {
      console.error('Signup error:', error)
      toast.error('An error occurred during registration. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full flex justify-center bg-gray-50 min-h-screen">
      <main className="flex flex-col min-h-screen bg-white max-w-[425px] w-full relative">
        {/* Content */}
        <div className="flex-1 w-full mx-auto px-4 py-12 flex items-center justify-center">
          <div className="w-full">
          {/* Header */}
          <div className="mb-8 items-center justify-center flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900 mb-2 items-center justify-center flex">Create Account</h1>
            <p className="text-sm text-gray-600">Sign up to get started</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="mb-2 block text-sm text-gray-500">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) {
                    setErrors({ ...errors, name: false })
                  }
                }}
                placeholder="Enter your name"
                className={`w-full border px-4 py-3 placeholder-gray-400 focus:outline-none ${
                  errors.name 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
            
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">Name is required</p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <label className="mb-2 block text-sm text-gray-500">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) {
                    setErrors({ ...errors, email: false })
                  }
                }}
                placeholder="Enter your email"
                className={`w-full border px-4 py-3 placeholder-gray-400 focus:outline-none ${
                  errors.email 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
               
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">Email is required</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="mb-2 block text-sm text-gray-500">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (errors.password) {
                    setErrors({ ...errors, password: false })
                  }
                }}
                placeholder="Enter your password"
                className={`w-full border px-4 py-3 placeholder-gray-400 focus:outline-none ${
                  errors.password 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">Password is required</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4566EC] cursor-pointer hover:bg-[#3a56d4] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-5 transition-colors duration-200 mt-6"
            >
              {isLoading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-[#4566EC] font-semibold cursor-pointer hover:text-indigo-600">
                Sign In
              </Link>
            </p>
          </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Signup