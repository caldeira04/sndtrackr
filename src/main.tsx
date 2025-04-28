import './utils/i18n'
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
import Notifications from './pages/Notifications'
import Admin from './pages/Admin'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Forbidden from './pages/Forbidden'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem('token')
  if (token) {
    return children
  } else {
    return <Navigate to='/' />
  }
}

const AdminProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem('token')
  const isAdmin = JSON.parse(localStorage.getItem('user') || '{}')?.isAdmin
  if (token && isAdmin) {
    return children
  } else {
    return <Navigate to='/forbidden' />
  }
}

export const version = '0.4.2'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/register' element={<Register />} />
        <Route path='/feed' element={<ProtectedRoute><Feed /></ProtectedRoute>} />
        <Route path='/profile/:id/post/:id' element={<ProtectedRoute><Post /></ProtectedRoute>} />
        <Route path='/explore' element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path='/log' element={<ProtectedRoute><Log /></ProtectedRoute>} />
        <Route path='/messages' element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path='/profile/:username' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path='/notifications' element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path='/admin' element={<AdminProtectedRoute><Admin /></AdminProtectedRoute>} />
        <Route path='/forbidden' element={<Forbidden />} />
      </Routes>
    </StrictMode>
  </BrowserRouter>
)
