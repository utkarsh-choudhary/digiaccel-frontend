import React from 'react'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({ children }) => {
  // Check if user has a token in localStorage
  const token = localStorage.getItem('token')

  if (token) {
    // Redirect to home if already authenticated
    return <Navigate to="/home" replace />
  }

  // Render the public component
  return children
}

export default PublicRoute

