import { StrictMode, JSX } from 'react'
import { createRoot } from 'react-dom/client'
import Feed from './pages/Feed'
import Explore from './pages/Explore'
import Log from './pages/Log'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import Post from './pages/Post'
import Register from './pages/Register'
import Landing from './pages/Landing'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to='/' />
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/register' element={<Register />} />
        <Route path='/feed' element={<ProtectedRoute><Feed /></ProtectedRoute>} />
        <Route path='/post/:id' element={<ProtectedRoute><Post /></ProtectedRoute>} />
        <Route path='/explore' element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path='/log' element={<ProtectedRoute><Log /></ProtectedRoute>} />
        <Route path='/messages' element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path='/profile/:username' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </StrictMode>
  </BrowserRouter>
)
