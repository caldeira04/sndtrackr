import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Explore() {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')

  const fetchUsers = async (searchQuery: string) => {
    if (!searchQuery) {
      setUsers([])
      return
    }
    try {
      const response = await fetch(`http://localhost:3001/users/search/${encodeURIComponent(searchQuery)}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data = await response.json()
      setUsers(data)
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
      <div>
        <h1 className="text-3xl font-bold mb-4">Explore</h1>
        <input
          type="text"
          placeholder="Search for users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 mb-4 w-full"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user: any) => (
            <div key={user.id} className="border p-4 rounded shadow flex justify-around items-center gap-4">
              <Link to={`/profile/${user.username}`} className="flex items-center gap-4">
                <img src={`http://localhost:3001${user.profileImage}`} alt={user.username} className="h-8 w-8 object-cover rounded" />
                <h2 className="text-xl font-semibold">{user.username}</h2>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
