import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { User } from '../utils/types'
import { API_BASE_URL } from '../config'
import Loading from '../components/Loading'
import { useTranslation } from 'react-i18next'

export default function Explore() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [query, setQuery] = useState<string>('')

  const fetchUsers = async (searchQuery: string) => {
    if (!searchQuery) {
      setUsers([])
      return
    }
    try {
      const response = await fetch(`${API_BASE_URL}/users/search/${encodeURIComponent(searchQuery)}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data = await response.json()

      const dataFiltered = data.filter((user: User) => user.username !== JSON.parse(localStorage.getItem('user') || '{}')?.username)

      setUsers(dataFiltered)
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    }
  }

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchUsers(query)
    }, 250)
    return () => clearTimeout(delayDebounceFn)
  }, [query])

  return (
    <>
      <Header />
      <div className='pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 xl:w-1/3'>
        <h1 className="text-accent">{t('explore.title')}</h1>
        <input
          type="text"
          placeholder={t('explore.searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="my-4 py-1 px-4 rounded-lg bg-gray-800 text-white w-full"
        />
        <div className="flex flex-col gap-4 w-full">
          {query.length > 0 && users.length === 0 && (
            <Loading />
          )}
          {users.map((user: User) => (
            <div key={user.id} className="border border-accent p-4 rounded shadow">
              <Link to={`/profile/${user.username}`}>
                <div className='flex w-full justify-between items-center gap-4'>
                  <div className='flex items-center gap-4'>
                    <img src={user.profileImage} alt={user.username} className="h-10 w-10 object-cover rounded" />
                    <h2 className="text-xl font-semibold">{user.username}</h2>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
