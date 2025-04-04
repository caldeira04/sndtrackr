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

export default function Profile() {
  const { username } = useParams()
  const [user, setUser] = useState<User>()
  const navigate = useNavigate()

  const fetchUser = async () => {
    try {
      const response = await fetch(`http://localhost:3001/users?username=${username}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data = await response.json()
      const userData = data[0]
      const postsResponse = await fetch(`http://localhost:3001/posts?userId=${userData.id}`)
      const postsData = await postsResponse.json()
      userData.posts = postsData
      // order posts by createdAt
      userData.posts.sort((a: Post, b: Post) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      })
      const totalReviews = postsData.length
      const averageGrade =
        postsData.reduce((acc: number, post: Post) => acc + post.rating, 0) / totalReviews
      userData.totalReviews = totalReviews
      userData.averageGrade = averageGrade.toFixed(1)
      userData.followers = userData.followers || 0
      userData.following = userData.following || 0

      setUser(userData)
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [username])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
  }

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
      <div>
        <h2 className='text-accent'>last reviews from this user</h2>
        <div className='p-4 pb-16'>
          {user?.posts?.length > 0 ? (
            user.posts.map((post: Post) => (
              <Link to={`/post/${post.id}`} key={post.id}>
                <PostCard
                  id={post.id}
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
