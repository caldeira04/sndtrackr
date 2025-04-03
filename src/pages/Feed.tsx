import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/PostCard'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

interface Post {
  rating: number
  albumImage: string
  albumTitle: string
  artist: string
  year: number
  reviewText: string
  timeAgo: string
  user: User[]
}

interface User {
  id: number
  username: string
  profileImage: string
  posts: Post[]
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [users, setUsers] = useState<User[]>([])

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:3001/users')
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

  // Hardcoding data is becoming messy, will start working on the backend

  return (
    <>
      <Header />
      <div className='p-4 pb-16'>
        <h2 className='text-accent'>friend's activity</h2>
        <div>
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id}>
              <Card
                key={post.id}
                id={post.id}
                username={post.username}
                profileImage={post.profileImage}
                rating={post.rating}
                albumImage={post.albumImage}
                albumTitle={post.albumTitle}
                artist={post.artist}
                year={post.year}
                reviewText={post.reviewText}
                timeAgo={post.timeAgo}
              />
            </Link>
          ))}
        </div>
        <Footer />
      </div>
    </>
  )
}
