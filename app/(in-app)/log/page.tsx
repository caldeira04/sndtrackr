"use client"

import { spotifySearch } from "@/app/actions/spotifySearch"
import LogDialog from "@/components/log-dialog"
import { Input } from "@/components/ui/input"
import { useState } from "react"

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

    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        setTimeout(() => {
            setQuery(e.target.value)
        }, 500)
        try {
            const results = spotifySearch(query)
            setAlbums(JSON.parse(JSON.stringify(results)))
        } catch (error) {
            console.error("Error searching for albums:", error)
        }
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
