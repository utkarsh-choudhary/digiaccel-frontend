import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { loginUser } from '../../api/User'
import UserContext from '../../context/UserContext'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({
    email: false,
    password: false
  })
  const navigate = useNavigate()
  const { setUser } = useContext(UserContext)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    const newErrors = {
      email: !email.trim(),
      password: !password.trim()
    }

    setErrors(newErrors)

    if (newErrors.email || newErrors.password) {
      return
    }

    setIsLoading(true)

    try {
      const response = await loginUser({ email, password })
      
      // Check if response is an axios error object
      if (response instanceof Error || response?.response) {
        // Error response from axios
        const errorMessage = response?.response?.data?.message || response?.message || 'Login failed'
        toast.error(errorMessage)
      } else if (response?.data?.success === false) {
        // Error response from backend
        toast.error(response.data.message || 'Login failed')
      } else if (response?.data?.success === true) {
        // Success response
        const { user, token } = response.data.data
        
        // Store token in localStorage
        localStorage.setItem('token', token)
        
        // Update user context
        setUser(user)
        
        // Show success toast
        toast.success(response.data.message || 'Login successful')
        
        // Redirect to home page after successful login
        setTimeout(() => {
          navigate('/home')
        }, 1000) // Small delay to show the toast message
      } else {
        toast.error('An unexpected error occurred')
      }
    } catch (error) {
      console.error('Login error:', error)
      toast.error('An error occurred during login. Please try again.')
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
          <div className="mb-8 flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-sm text-gray-600">Sign in to continue to your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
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
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#4566EC] font-semibold cursor-pointer hover:text-indigo-600">
                Sign Up
              </Link>
            </p>
          </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default LoginPage