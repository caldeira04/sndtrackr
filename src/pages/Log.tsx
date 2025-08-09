import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Modal from '../components/Modal'
import SearchCard from '../components/log/SearchCard'
import { Album } from '../utils/types'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../config'
import { useTranslation } from 'react-i18next'
import Cookies from 'js-cookie'

export default function Log() {
  const { t } = useTranslation()
  const [albums, setAlbums] = useState<Album[]>([])
  const [query, setQuery] = useState('')
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [rating, setRating] = useState<number>(0)
  const [isLoading, setIsLoading] = useState(false)
  const [hoveredStar, setHoveredStar] = useState<number>(rating)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const fetchAlbums = async (searchQuery: string) => {
    if (!searchQuery) {
      setAlbums([])
      return
    }
    try {
      const response = await fetch(`${API_BASE_URL}/spotify-search/${encodeURIComponent(searchQuery)}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const data: Album[] = await response.json()
      setAlbums(data)
    } catch (error) {
      console.error('Error fetching albums:', error)
      setAlbums([])
    }
  }

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchAlbums(query)
    }, 250)
    return () => clearTimeout(delayDebounceFn)
  }, [query])

  const handleAlbumClick = (album: Album) => {
    setSelectedAlbum(album)
    setIsModalOpen(true)
  }

  const handleSubmitReview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const rating = Number(formData.get('rating'))
    const reviewText = formData.get('reviewText') as string

    if (!selectedAlbum) return

    const reviewData = {
      albumId: selectedAlbum.id,
      albumImage: selectedAlbum.images[0]?.url || '',
      albumName: selectedAlbum.name,
      albumLink: selectedAlbum.url,
      artistName: selectedAlbum.artist,
      year: selectedAlbum.year,
      rating,
      reviewText,
    }

    try {
      const token = Cookies.get('token')
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify(reviewData)
      })

      if (!response.ok) {
        setIsLoading(false)
        throw new Error('Network response was not ok')
      }
      const newPost = await response.json()
      console.log('New post created:', newPost)
      setIsModalOpen(false)
      setIsSubmitting(false)
      setSelectedAlbum(null)
      navigate('/feed')
    } catch (error) {
      console.error('Error creating post:', error)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Header />
      <div className='pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 xl:w-1/3'>
        <h1 className='text-accent'>{t('log.title')}</h1>
        <input
          type='text'
          className='mt-4 py-1 px-4 rounded-lg bg-gray-800 text-white w-full'
          placeholder={t('log.searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)} />
        {query.length > 0 && albums.length === 0 && (
          <div className="flex items-center justify-center h-screen">
            <div className="w-10 h-10 border-4 border-t-transparent border-accent rounded-full animate-spin"></div>
          </div>
        )}
        {albums.length > 0 ? (
          albums.map((album) => (
            <div onClick={() => handleAlbumClick(album)} className='cursor-pointer'>
              <SearchCard
                key={album.id}
                album={album.name}
                artist={album.artist}
                year={album.year}
                albumCover={album.images[0]?.url}
              />
            </div>
          ))
        ) : query.length === 0 ? (
          <p className='mt-4'>{t('log.empty.list')}</p>
        ) : (
          <p className='mt-4'>{t('log.empty.notfound')}</p>
        )}

        {isModalOpen && (
          <Modal
            onClose={() => setIsModalOpen(false)}
            title={t('log.modal.title')}
            isOpen={isModalOpen}
          >
            <form onSubmit={handleSubmitReview} className='flex flex-col py-4'>
              <div className='flex items-center gap-4'>
                <img src={selectedAlbum?.images[0]?.url} alt={selectedAlbum?.name} className='h-32 w-32 object-cover rounded-lg mb-4' />
                <div className='flex flex-col'>
                  <p className='text-gray-400'>{selectedAlbum?.artist} ({selectedAlbum?.year})</p>
                  <h2 className='text-white'>{selectedAlbum?.name}</h2>
                </div>
              </div>
              <div className='flex flex-col gap-2'>
                <label htmlFor="rating" className='text-accent'>{t('log.modal.rating')}:</label>
                <div>
                  {[...Array(5)].map((_, index) => {
                    const starValue = index + 1
                    return (
                      <label key={starValue} className='cursor-pointer'>
                        <input
                          type="radio"
                          name="rating"
                          value={starValue}
                          className='hidden'
                          onChange={() => setRating(starValue)}
                          required
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          onMouseEnter={() => setHoveredStar(starValue)}
                          onMouseLeave={() => setHoveredStar(rating)}
                          className={`text-2xl transition-colors duration-200
                            ${hoveredStar >= starValue ? 'text-accent' : 'text-white'}
                          `}
                        />
                      </label>
                    )
                  })}
                </div>

                <div className='flex flex-col gap-2'>
                  <label htmlFor="reviewText" className='text-accent'>{t('log.modal.review')}:</label>
                  <textarea name="reviewText" className='mb-4 py-1 px-2 rounded-lg bg-gray-800 text-white h-24'></textarea>
                </div>
              </div>
              <button type="submit" className={`bg-accent text-black py-2 px-4 rounded-lg cursor-pointer ${isLoading ? 'bg-gray-600 cursor-not-allowed' : ''}`} disabled={isLoading} >{isSubmitting ? 'submitting...' : 'submit'}</button>
            </form>

          </Modal>
        )}
      </div>
      <Footer />
    </>
  )
}
