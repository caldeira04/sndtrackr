import './utils/i18n'
import { StrictMode, JSX, useState, useEffect } from 'react'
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
import { API_BASE_URL } from './config'
import Loading from './components/Loading'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          credentials: 'include',
        })
        if (response.ok) {
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error verifying authentication:', error)
        setIsAuthenticated(false)
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }
    verifyAuth()
  }, [])

  if (isLoading) {
    return <Loading />
  }
  return isAuthenticated ? children : <Navigate to='/' />
}

const AdminProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          credentials: 'include',
        })
        if (response.ok) {
          const user = await response.json()
          setIsAdmin(user.isAdmin)
        } else {
          setIsAdmin(false)
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error verifying admin:', error)
        setIsAdmin(false)
        localStorage.removeItem('user')
      } finally {
        setIsLoading(false)
      }
    }
    verifyAdmin()
  }, [])

  if (isLoading) {
    return <Loading />
  }
  return isAdmin ? children : <Navigate to='/forbidden' />
}

export const version = '0.4.3'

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
