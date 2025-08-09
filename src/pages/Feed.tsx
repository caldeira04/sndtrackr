import '../assets/index.css'
import Header from '../components/Header'
import Card from '../components/feed/PostCard'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { Post } from '../utils/types'
import { API_BASE_URL } from '../config'
import Loading from '../components/Loading'
import { useTranslation } from 'react-i18next'
import Cookies from 'js-cookie'

export default function Feed() {
  const { t } = useTranslation()
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchFeed = async () => {
    const token = Cookies.get('token')
    try {
      const response = await fetch(`${API_BASE_URL}/feed`, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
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
        <Loading />
      )}
      <Header />
      <div className='pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 lg:mx-auto xl:w-1/3'>
        <h2 className='text-accent'>{t('feed.title')}</h2>
        <div>
          {posts.map((post) => (
            <Link to={`/profile/${post.user?.username}/post/${post.id}`} key={post.id} state={{ from: 'feed' }}>
              <Card
                id={post.id}
                username={post.user?.username}
                profileImage={post.user?.profileImage}
                isAdmin={post.user?.isAdmin}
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
