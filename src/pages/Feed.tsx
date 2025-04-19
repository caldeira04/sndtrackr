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
  const [isLoading, setIsLoading] = useState(true)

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
      setIsLoading(false)
    } catch (error) {
      console.error('Error fetching feed:', error)
    }
  }

  useEffect(() => {
    fetchFeed()
  }, [])

  return (
    <>
      {isLoading && (
        <div className="flex items-center justify-center h-screen">
          <div className="w-10 h-10 border-4 border-t-transparent border-accent rounded-full animate-spin"></div>
        </div>
      )}
      <Header />
      <div className='pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 lg:mx-auto xl:w-1/3'>
        <h2 className='text-accent'>friend's activity</h2>
        <div>
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id} state={{ from: 'feed' }}>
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
                createdAt={post.createdAt}
              />
            </Link>
          ))}
        </div>
        <Footer />
      </div>
    </>
  )
}
