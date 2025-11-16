import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  // Check if user has a token in localStorage
  const token = localStorage.getItem('token')

  if (!token) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />
  }

  // Render the protected component
  return children
}

export default ProtectedRoute

