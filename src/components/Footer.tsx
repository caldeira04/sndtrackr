import { faUser, faCompass, faNewspaper, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { NavLink } from 'react-router-dom'
import PlayBtn from './playBtn'

export default function Footer() {
  let user = null
  let username = ''

  try {
    const userData = localStorage.getItem('user')
    if (userData) {
      user = JSON.parse(userData)
      username = user?.username || ''
    }
  } catch (error) {
    console.error('Error parsing user data from localStorage:', error)
  }

  const navItems = [
    { path: '/feed', icon: faNewspaper },
    { path: '/explore', icon: faCompass },
    { path: '/log', component: PlayBtn, isPlayButton: true },
    { path: '/messages', icon: faEnvelope },
    { path: username ? `/profile/${username}` : '/register', icon: faUser },
  ]

  return (
    <footer className='text-main text-xs fixed bottom-0 left-0 w-full h-20 justify-center items-center '>
      <div className='flex px-8 justify-between items-center h-full' style={{ background: 'linear-gradient(180deg, #000 0%, #002F2F 100%)' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
          >
            {item.isPlayButton && item.component ? (
              <item.component />
            ) : (
              <FontAwesomeIcon icon={item.icon!} size='3x' />
            )
            }
            {/* Barrinha azul para a rota ativa */}
            {window.location.pathname === item.path && (
              <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-teal-400 rounded-b-md" />
            )}
          </NavLink>
        ))}
      </div>
    </footer>
  )
}

