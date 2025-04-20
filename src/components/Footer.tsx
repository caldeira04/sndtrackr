import { faUser, faCompass, faNewspaper, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { NavLink } from 'react-router-dom'
import PlayButton from './footer/PlayButton'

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
    { path: '/log', component: PlayButton, isPlayButton: true },
    { path: '/messages', icon: faEnvelope },
    { path: username ? `/profile/${username}` : '/register', icon: faUser },
  ]

  return (
    <footer className=' text-[8pt] fixed bottom-0 left-0 w-full h-20 justify-center items-center' style={{ background: 'linear-gradient(180deg, #000 0%, #002F2F 100%)' }}>
      <div className='flex px-8 justify-between items-center h-full w-full mx-auto md:w-1/2 lg:w-1/2 xl:w-1/3'>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
          >
            {item.isPlayButton && item.component ? (
              <div className='flex flex-col justify-start'>
                <item.component />
              </div>
            ) : (
              <div className='flex flex-col justify-start items-center'>
                <FontAwesomeIcon icon={item.icon!} size='3x' />
                {item.path === window.location.pathname ? (
                  <div className={`h-1 mt-2 block rounded-lg w-full bg-accent`} />
                ) : (
                  <div className={`h-1 mt-2 block rounded-lg w-full bg-transparent`} />
                )}
              </div>
            )
            }
          </NavLink>
        ))}
      </div>
    </footer>
  )
}

