import { faUser, faCompass, faNewspaper, faBell } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { NavLink } from 'react-router-dom'
import PlayButton from './footer/PlayButton'
import { API_BASE_URL } from '../config'
import { useState, useEffect } from 'react'

export default function Footer() {
  const [user, setUser] = useState<any>(null)
  const [notificationsAmount, setNotificationsAmount] = useState(0)

  const getNotifications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/unread`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      })
      const data = await response.json()
      setNotificationsAmount(data.length)
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }

  useEffect(() => {
    getNotifications()
  }, [])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/account/verify`, {
          method: 'GET',
          credentials: 'include',
        })
        if (response.ok) {
          setUser(await response.json())
          localStorage.setItem('user', JSON.stringify(user))
        } else {
          localStorage.removeItem('user')
        }
      } catch (error) {
        console.error('Error fetching user:', error)
        localStorage.removeItem('user')
      }
    }
    fetchUser()
  }, [])

  const navItems = [
    { path: '/feed', icon: faNewspaper },
    { path: '/explore', icon: faCompass },
    { path: '/log', component: PlayButton, isPlayButton: true },
    { path: '/notifications', icon: faBell, isNotifications: true },
    { path: user ? `/profile/${user.username}` : '/register', icon: faUser },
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
              <div className='flex flex-col justify-start items-center relative '>
                <FontAwesomeIcon icon={item.icon!} size='3x' />
                {item.isNotifications && notificationsAmount > 0 && (
                  <span className='absolute bottom-8 right-3 text-xs bg-red-500 text-black rounded-full px-2 py-1'>
                    {notificationsAmount}
                  </span>
                )}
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
    </footer >
  )
}

