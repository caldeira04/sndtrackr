import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/PostCard'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

interface Post {
  id: number
  rating: number
  albumImage: string
  albumTitle: string
  artist: string
  year: number
  reviewText: string
  createdAt: string
  user: {
    id: number
    username: string
    profileImage: string
  }
}

export default function Feed() {
  const DB_URL = 'https://532d-189-112-9-69.ngrok-free.app'
  const [posts, setPosts] = useState<Post[]>([])
  const timeAgo = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })

  const fetchFeed = async () => {
    try {
      const response = await fetch(`${DB_URL}/feed`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        }
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data = await response.json()
      setPosts(data)
    } catch (error) {
      console.error('Error fetching feed:', error)
    }
  }

  useEffect(() => {
    fetchFeed()
  }, [])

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
                username={post.user.username}
                profileImage={post.user.profileImage}
                rating={post.rating}
                albumImage={post.albumImage}
                albumName={post.albumTitle}
                artistName={post.artist}
                year={post.year}
                reviewText={post.reviewText}
                createdAt={timeAgo}
              />
            </Link>
          ))}
        </div>
        <Footer />
      </div>
    </>
  )
}
