import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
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
      ) : query.length === 0 ?
        (
          <p className='mt-4'>search for an album</p>
        )

        :
        (
          <p className='mt-4'>no albums found</p>
        )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-900 p-6 rounded-lg text-white w-full max-w-md">
            <h3 className="text-xl mb-4">Write a Review for {selectedAlbum?.name}</h3>
            <form onSubmit={handleSubmitReview}>
              <div className="mb-4">
                <label className="block mb-1">Rating (1-5):</label>
                <input
                  type="number"
                  name="rating"
                  min="1"
                  max="5"
                  required
                  className="w-full py-1 px-2 rounded bg-gray-800 text-white"
                />
              </div>
              <div className="mb-4">
                <label className="block mb-1">Review:</label>
                <textarea
                  name="reviewText"
                  required
                  className="w-full py-1 px-2 rounded bg-gray-800 text-white"
                  rows={4}
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-1 px-4 rounded bg-gray-700 hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-1 px-4 rounded bg-accent hover:bg-opacity-80"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
