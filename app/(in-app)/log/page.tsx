"use client"

import { AlbumCard, LogDialog } from "@/components/log-dialog"
import { Input } from "@/components/ui/input"
import { useSpotifySearch } from "@/hooks/use-spotify-search"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { getTranslation } from "@/lib/i18n/server"

export interface Album {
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

export default function Log() {
    const t = getTranslation()
    const [query, setQuery] = useState("")
    const { results, loading } = useSpotifySearch(query)

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">{t('log.title')}</h2>
            <Input
                placeholder={t('log.search')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            {loading && <div><Loader2 className="animate-spin" /></div>}
            {results?.map((album) => (
                <AlbumCard
                    key={album.id}
                    album={album}
                />
            ))}
        </div>
    )
}
