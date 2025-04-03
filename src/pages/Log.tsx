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

  const fetchAlbums = async (searchQuery: string) => {
    if (!searchQuery) {
      setAlbums([])
      return
    }
    try {
      const response = await fetch(`http://localhost:3001/spotify-search/${encodeURIComponent(searchQuery)}`)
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

  return (
    <>
      <Header />
      <main className='flex flex-col items-center justify-center h-full text-white'>
        <h1 className='text-4xl'>Log</h1>
        <input
          type='text'
          className='mt-4 py-1 px-4 rounded-lg bg-gray-800 text-white w-full'
          placeholder='Search...'
          value={query}
          onChange={(e) => setQuery(e.target.value)} />
      </main>
      {albums.length > 0 ? (
        albums.map((album) => (
          <SearchCard
            key={album.id}
            album={album.name}
            artist={album.artist}
            year={album.year}
            albumCover={album.images[0]?.url}
          />
        ))
      ) : (
        <p className='mt-4'>No albums found</p>
      )}
      <Footer />
    </>
  )
}
