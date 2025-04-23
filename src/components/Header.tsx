import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import '../assets/index.css'
import i18n from 'i18next'
import { API_BASE_URL } from '../config'
import { version } from '../main'

export default function Header() {
  const [notificationsAmount, setNotificationsAmount] = useState(0)
  const langs = ['en-US', 'pt-BR', 'de-DE'] as const

  const toggleLang = () => {
    const current = i18n.language
    const nextIndex = (langs.indexOf(current as typeof langs[number]) + 1) % langs.length
    i18n.changeLanguage(langs[nextIndex])
  }


  const getNotifications = async () => {
    const token = localStorage.getItem('token')
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/unread`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      const data = await response.json()
      setNotificationsAmount(data.length)
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      getNotifications()
    }
  }, [])

  return (
    <>
      <div className='px-4 flex flex-row w-full justify-center items-center'>
        <button onClick={toggleLang} className='cursor-pointer'>
          <FontAwesomeIcon icon={faGlobe} className='text-white text-2xl' />
        </button>

        <div className='flex flex-col justify-center w-full items-center py-2 self-center'>
          <h1 className='text-main text-4xl'>sndtrackr</h1>
          <p className='text-sm opacity-50'>beta {version}</p>
        </div>
        <Link to='/notifications' className='text-2xl static'>
          {notificationsAmount > 0 && (
            <span className='absolute top-8 right-1 text-xs bg-red-500 text-black rounded-full px-2 py-1'>
              {notificationsAmount}
            </span>
          )}
          <FontAwesomeIcon icon={faBell} className='text-white' />
        </Link>
      </div >
    </>
  )
}
