"use client"
import { ExploreCard } from "@/components/explore-card"
import { Input } from "@/components/ui/input"
import { useUserSearch } from "@/hooks/use-user-search"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"

export default function Explore() {
    const { t } = useTranslation()
    const [query, setQuery] = useState("")
    const { results, loading } = useUserSearch(query)

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">{t('explore.title')}</h2>
            <Input
                placeholder="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {loading && <div><Loader2 className="animate-spin" /></div>}
            {results.map((user) => (
                <ExploreCard
                    key={user.id}
                    username={user.username}
                    profileImage={user.profileImage}
                />
            ))}
        </div>
    )
}
