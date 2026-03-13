"use client"
import { useState, useEffect } from "react"

interface Album {
    id: string
    name: string
    artists: {
        name: string
    }[]
    release_date: string
    images: {
        height: number
        url: string
        width: number
    }[]
    url: string
}

type SpotifyAlbum = {
    id: string
    name: string
    artists: { name: string }[]
    release_date: string
    images: {
        height: number
        url: string
        width: number
    }[]
    external_urls: {
        spotify: string
    }
}

function mapSpotifyAlbum(item: SpotifyAlbum): Album {
    return {
        id: item.id,
        name: item.name,
        artists: item.artists.map((artist) => ({ name: artist.name })),
        release_date: item.release_date,
        images: item.images,
        url: item.external_urls.spotify
    }
}

const cache = new Map<string, Album[]>()

export function useSpotifySearch(query: string) {
    const [results, setResults] = useState<Album[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!query.trim()) {
            setResults([])
            return
        }
        const handler = setTimeout(async () => {
            if (cache.has(query)) {
                setResults(cache.get(query)!)
                return
            }

            setLoading(true)

            try {
                const res = await fetch(`/api/spotify/search?q=${encodeURIComponent(query)}`)
                const data: SpotifyAlbum[] = await res.json()
                const albums: Album[] = data.map(mapSpotifyAlbum)
                cache.set(query, albums)
                setResults(albums)
            } catch (error) {
                console.error("Error searching for albums:", error);
                setResults([])
            } finally {
                setLoading(false)
            }
        }, 1000)

        return () => {
            clearTimeout(handler)
        }
    }, [query])

    return { results, loading }
}
