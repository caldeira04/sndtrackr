import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { API_BASE_URL } from "../config"
import { useTranslation } from "react-i18next"
import Cookies from "js-cookie"

export default function Forbidden() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()
  const { t } = useTranslation()

  const fetchUser = async () => {
    try {
      const token = Cookies.get('token')
      const response = await fetch(`${API_BASE_URL}/account/verify`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.ok) {
        const user = await response.json()
        setUsername(user.username)
        return user
      } else {
        throw new Error('Failed to fetch user')
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      return null
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-accent">{t('forbidden.title')}</h1>
      <p className="mt-4 text-lg text-gray-500">{t('forbidden.description')}</p>
      <p className="mt-2 text-lg text-gray-500">{t('forbidden.description2')}</p>
      <button
        className="cursor-pointer bg-accent hover:bg-accent-hover text-black mt-4 px-6 py-3 rounded-md transition-colors"
        onClick={() => navigate(`/profile/${username}`)}>
        {t('forbidden.return')}
      </button>
    </div>
  )
}
