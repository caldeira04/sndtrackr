"use client"

import { spotifySearch } from "@/app/actions/spotifySearch"
import LogDialog from "@/components/log-dialog"
import { Input } from "@/components/ui/input"
import { useState, useRef } from "react"

interface Album {
    id: string
    name: string
    artist: string
    year: number
    images: {
        height: number
        url: string
        width: number
    }[]
    url: string
}

export default function Log() {
    const [query, setQuery] = useState("")
    const [albums, setAlbums] = useState<Album[]>([])
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    async function searchAlbums(q: string) {
        if (!q.trim()) return
        try {
            const res = await fetch(`/api/spotify/search?q=${encodeURIComponent(query)}`)
            const data = await res.json()
            setAlbums(data)
        } catch (error) {
            console.error("Error searching for albums:", error);
        }
    }

    async function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value
        setQuery(value)

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
            searchAlbums(value)
        }, 1000)

    }

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">log a new album</h2>
            <Input
                placeholder="search"
                value={query}
                onChange={handleSearch}
            />
            {albums?.map((album) => (
                <LogDialog
                    key={album.id}
                    album={album}
                />
            ))}
        </div>
    )
}
