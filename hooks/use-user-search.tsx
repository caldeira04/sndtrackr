import { getUsers } from "@/app/actions/users"
import { useState, useEffect } from "react"

interface User {
    id: string
    username: string
    actualName: string
    profileImage: string
}

type SearchUser = {
    id: string
    username: string
    actualName?: string | null
    profileImage: string | null
}

const cache = new Map<string, User[]>()

export function useUserSearch(query: string) {
    const [results, setResults] = useState<User[]>([])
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
                const res = await getUsers(query)
                if (!res.success) {
                    setResults([])
                    return
                }
                const users: User[] = res.data.map((user: SearchUser) => ({
                    id: user.id,
                    username: user.username,
                    actualName: user.actualName ?? user.username,
                    profileImage: user.profileImage ?? "https://placehold.jp/150x150.png"
                }))
                cache.set(query, users)
                setResults(users)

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
