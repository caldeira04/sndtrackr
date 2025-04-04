import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Feed from './pages/Feed'
import Explore from './pages/Explore'
import Log from './pages/Log'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import Post from './pages/Post'
import Landing from './pages/Landing'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/feed' element={<Feed />} />
        <Route path='/post/:id' element={<Post />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/log' element={<Log />} />
        <Route path='/messages' element={<Messages />} />
        <Route path='/profile/:username' element={<Profile />} />
      </Routes>
    </StrictMode>
  </BrowserRouter>
)
