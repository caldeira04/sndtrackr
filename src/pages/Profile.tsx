import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostCard from '../components/feed/PostCard'
import ProfileCard from '../components/profile/ProfileCard'

interface User {
  id: number
  username: string
  actualName: string
  profileImage: string
  following: number
  followers: number
  totalReviews: number
  averageGrade: number
  posts: Post[]
}

interface Post {
  id: number
  rating: number
  albumImage: string
  albumName: string
  artistName: string
  year: number
  reviewText: string
  createdAt: string
}

interface FollowUser {
  id: number
  username: string
  profileImage: string
}

export default function Profile() {
  const { username } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const getLoggedInUserId = () => JSON.parse(localStorage.getItem('user') || '{}')?.id
  const [loggedInUserId, setLoggedInUserId] = useState(getLoggedInUserId())

  const navigate = useNavigate()

  const fetchUser = async () => {
    try {
      const response = await fetch(`http://localhost:3001/users/${username}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const userData = await response.json()
      if (!userData) throw new Error('User not found')

      const postsResponse = await fetch(`http://localhost:3001/posts?userId=${userData.id}`)
      const postsData = await postsResponse.json()
      userData.posts = postsData.sort((a: Post, b: Post) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      const averageGrade = postsData.reduce((acc: number, post: Post) => acc + post.rating, 0) / postsData.length || 0
      userData.totalReviews = postsData.length
      userData.averageGrade = averageGrade.toFixed(1)

      const followersResponse = await fetch(`http://localhost:3001/followers/${userData.id}`)
      const followingResponse = await fetch(`http://localhost:3001/following/${userData.id}`)
      const followersList = await followersResponse.json()
      const followingList = await followingResponse.json()
      userData.followers = followersList.length
      userData.following = followingList.length
      setUser(userData)
      setFollowers(followersList)
      setFollowing(followingList)

      const token = localStorage.getItem('token')
      if (token && loggedInUserId) {
        const followCheck = await fetch(`http://localhost:3001/followers/${userData.id}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        })
        const followersData = await followCheck.json()
        setIsFollowing(followersData.some((f: FollowUser) => f.id === loggedInUserId))
      } else {
        setIsFollowing(false)
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      setUser(null)
    }
  }

  const handleFollow = async () => {
    try {
      const method = isFollowing ? 'DELETE' : 'POST'
      const response = await fetch(`http://localhost:3001/follow/${user?.id}`, {
        method,
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
      })
      if (!response.ok) throw new Error('Error when trying to follow/unfollow')
      setIsFollowing(!isFollowing)
      setFollowers(prev =>
        isFollowing
          ? prev.filter(f => f.id !== loggedInUserId)
          : [...prev, { id: loggedInUserId, username: 'Eu', profileImage: '' }]
      )
      setUser(prev => prev ? { ...prev, followers: isFollowing ? prev.followers - 1 : prev.followers + 1 } : prev)
    } catch (error) {
      console.error('Error following/unfollowing user:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setLoggedInUserId(null)
    navigate('/')
  }

  useEffect(() => {
    fetchUser()
  }, [username, loggedInUserId])

  useEffect(() => {
    const handleStorageChange = () => {
      const newLoggedInUserId = getLoggedInUserId()
      if (newLoggedInUserId !== loggedInUserId) {
        setLoggedInUserId(newLoggedInUserId)
      }
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [loggedInUserId])

  if (!user) return <p className='text-center'>Loading...</p>

  return (
    <>
      <Header />
      <button
        className='cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded'
        onClick={handleLogout}
      >
        Logout
      </button>
      <ProfileCard
        id={user?.id}
        username={user?.username}
        actualName={user?.actualName}
        profileImage={`http://localhost:3001${user?.profileImage}`}
        following={user?.following}
        followers={user?.followers}
        totalReviews={user?.totalReviews}
        averageGrade={user?.averageGrade}
      />
      {loggedInUserId !== user?.id && (
        <button
          onClick={handleFollow}
          className={`cursor-pointer bg-black text-white border border-accent py-2 px-4 rounded ${isFollowing ? 'bg-red-500' : 'bg-green-500'}`}
        >
          {isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      )}
      <div>
        <h2 className='text-accent'>followers</h2>
        <ul>
          {followers.map(f => (
            <li key={f.id} className='flex items-center'>
              <Link to={`/profile/${f.username}`} className='ml-2 text-accent'>
                {f.username}
              </Link>
            </li>
          ))}
        </ul>
        <h2 className='text-accent'>following</h2>
        <ul>
          {following.map(f => (
            <li key={f.id} className='flex items-center'>
              <Link to={`/profile/${f.username}`} className='ml-2 text-accent'>
                {f.username}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className='text-accent'>last reviews from this user</h2>
        <div className='p-4 pb-16'>
          {user?.posts?.length > 0 ? (
            user.posts.map((post: Post) => (
              <Link to={`/post/${post.id}`} key={post.id}>
                <PostCard
                  rating={post.rating}
                  albumImage={post.albumImage}
                  albumName={post.albumName}
                  artistName={post.artistName}
                  year={post.year}
                  reviewText={post.reviewText}
                  createdAt={post.createdAt}
                />
              </Link>
            ))
          ) : (
            <p className='text-center'>this user has no reviews yet</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
