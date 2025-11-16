import React, { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import LandingPage from './components/Landing/LandingPage'
import UserContextProvider from './context/UserContextProvider'
import HomePage from './components/Home/HomePage'
import LoginPage from './components/Login/LoginPage'
import Signup from './components/Signup/Signup'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import { Routes, Route, Navigate } from 'react-router-dom'



function App() {


  return (
    
    <UserContextProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="" element={<LandingPage/>} />
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <LoginPage/>
            </PublicRoute>
          } 
        />
        <Route 
          path="/signup" 
          element={
            <PublicRoute>
              <Signup/>
            </PublicRoute>
          } 
        />
        <Route 
          path="/home" 
          element={
            <ProtectedRoute>
              <HomePage/>
            </ProtectedRoute>
          } 
        />
        {/* Catch-all route - redirect to login for protected routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      </UserContextProvider>
  )
}

export default App
