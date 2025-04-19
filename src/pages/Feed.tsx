import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/PostCard'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { Post } from '../utils/types'
import { API_BASE_URL } from '../config'

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([])
  const timeAgo = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })

  const fetchFeed = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/feed`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        }
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data: Post[] = await response.json()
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
      <div className='pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 lg:mx-auto xl:w-1/3'>
        <h2 className='text-accent'>friend's activity</h2>
        <div>
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id}>
              <Card
                id={post.id}
                username={post.user?.username}
                profileImage={post.user?.profileImage}
                rating={post.rating}
                albumImage={post.albumImage}
                albumName={post.albumName}
                artistName={post.artistName}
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
