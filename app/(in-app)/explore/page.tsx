"use client"
import { ExploreCard } from "@/components/explore-card"
import { Input } from "@/components/ui/input"
import { useUserSearch } from "@/hooks/use-user-search"
import { useState } from "react"

interface User {
    id: number
    username: string
    profileImage: string
}

const users: User[] = []

export default function Explore() {
    const [query, setQuery] = useState("")
    const { results, loading } = useUserSearch(query)

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">search for other users</h2>
            <Input
                placeholder="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {loading && <div>loading...</div>}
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
