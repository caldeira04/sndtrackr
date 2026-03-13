import type { Review } from "@/app/(in-app)/feed/page"
import { getFollowingFeed } from "@/app/actions/feed"
import { useState, useEffect } from "react"

const cache = new Map<string, Review[]>()

type FeedReview = {
    id: number
    userId: string
    user: {
        username: string
        profileImage: string | null
        role: string
    }
    rating: number
    albumImage: string
    albumName: string
    artistName: string
    year: number
    reviewText: string | null
    createdAt: Date
}

export function useFeed(query: string) {
    const [results, setResults] = useState<Review[]>([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function fetchData() {
            if (!query.trim()) {
                setResults([])
                return
            }
            if (cache.has(query)) {
                setResults(cache.get(query)!)
                return
            }

            setLoading(true)

            try {
                const res = await getFollowingFeed()
                if (!res.success) {
                    setResults([])
                    return
                }
                const reviews: Review[] = res.data.map((review: FeedReview) => ({
                    id: review.id,
                    user: {
                        id: review.userId,
                        username: review.user.username,
                        profileImage: review.user.profileImage ?? "https://placehold.jp/150x150.png",
                        role: review.user.role
                    },
                    rating: review.rating,
                    albumImage: review.albumImage,
                    albumName: review.albumName,
                    artistName: review.artistName,
                    year: review.year,
                    reviewText: review.reviewText ?? "",
                    createdAt: review.createdAt
                }))
                cache.set(query, reviews)
                setResults(reviews)

            } catch (error) {
                console.error("Error searching for albums:", error);
                setResults([])
            } finally {
                setLoading(false)
            }

        }

        fetchData()
    }, [query])

    return { results, loading }
}
