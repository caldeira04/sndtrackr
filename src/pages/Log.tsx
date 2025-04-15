import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Modal from '../components/Modal'
import SearchCard from '../components/log/SearchCard'

interface Album {
  id: number
  name: string
  artist: string
  year: number
  images: { height: number, url: string, width: number }[]
}

export default function Log() {
  const [albums, setAlbums] = useState<Album[]>([])
  const [query, setQuery] = useState('')
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [rating, setRating] = useState<number | null>(null)

  const fetchAlbums = async (searchQuery: string) => {
    if (!searchQuery) {
      setAlbums([])
      return
    }
    try {
      const response = await fetch(`https://backend-sndtrackr.vercel.app/spotify-search/${encodeURIComponent(searchQuery)}`)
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
    const formData = new FormData(e.currentTarget)
    const rating = Number(formData.get('rating'))
    const reviewText = formData.get('reviewText') as string

    if (!selectedAlbum) return

    const reviewData = {
      // album harddata should be replaced with albumId for client-side loading, relieving server work
      albumImage: selectedAlbum.images[0]?.url || '',
      albumName: selectedAlbum.name,
      artistName: selectedAlbum.artist,
      year: selectedAlbum.year,
      rating,
      reviewText,
    }

    const token = localStorage.getItem('token')
    console.log('Token:', token)

    try {
      const response = await fetch('https://backend-sndtrackr.vercel.app/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(reviewData)
      })

      if (!response.ok) throw new Error('Network response was not ok')
      const newPost = await response.json()
      console.log('New post created:', newPost)
      setIsModalOpen(false)
      setSelectedAlbum(null)
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  return (
    <>
      <Header />
      <main className='flex flex-col h-full text-white'>
        <h1 className='text-accent'>log a new album</h1>
        <input
          type='text'
          className='mt-4 py-1 px-4 rounded-lg bg-gray-800 text-white w-full'
          placeholder='search'
          value={query}
          onChange={(e) => setQuery(e.target.value)} />
      </main>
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
        <p className='mt-4'>search for an album</p>
      ) : (
        <p className='mt-4'>no albums found</p>
      )}

      {isModalOpen && (
        <Modal
          onClose={() => setIsModalOpen(false)}
          title={`Log new album`}
          isOpen={isModalOpen}
        >
          <form onSubmit={handleSubmitReview} className='flex flex-col py-4'>
            <div className='flex items-center gap-4'>
              <img src={selectedAlbum?.images[0]?.url} alt={selectedAlbum?.name} className='h-32 w-32 object-cover rounded-lg mb-4' />
              <div className='flex flex-col'>
                <h2 className='text-white'>{selectedAlbum?.name}</h2>
                <p className='text-gray-400'>{selectedAlbum?.artist}</p>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <label htmlFor="rating" className='text-accent'>Rating:</label>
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
                        className={
                          rating && starValue <= rating
                            ? 'text-accent text-2xl'
                            : 'text-gray-400 text-2xl'
                        }
                      />
                    </label>
                  )
                })}
              </div>

              <div className='flex flex-col gap-2'>
                <label htmlFor="reviewText" className='text-accent'>Review:</label>
                <textarea name="reviewText" required className='mb-4 py-1 px-2 rounded-lg bg-gray-800 text-white h-24'></textarea>
              </div>
            </div>
            <button type="submit" className='bg-accent text-black py-2 px-4 rounded-lg'>Submit</button>
          </form>

        </Modal>
      )}

      <Footer />
    </>
  )
}
