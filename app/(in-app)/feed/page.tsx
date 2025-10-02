"use client"
import { getFollowingFeed } from "@/app/actions/feed"
import { FeedCard } from "@/components/feed-card"
import { getTranslation } from "@/lib/i18n/server"
import { useEffect, useState } from "react"

export interface Review {
    id: number
    user: {
        id: string
        username: string
        profileImage: string
        role: string
    }
    rating: number
    albumImage: string
    albumName: string
    artistName: string
    year: number
    reviewText: string
    createdAt: Date
}

export default function Feed() {
    const t = getTranslation()
    const [reviews, setReviews] = useState<Review[]>()
    const [lastLoaded, setLastLoaded] = useState<number>()
    const [isFetching, setIsFetching] = useState<boolean>(false)

    async function fetchPosts(cursor?: number) {
        if (isFetching) return
        setIsFetching(true)

        try {

            const res = await getFollowingFeed(cursor)
            if (!res.success) {
                return <div>{t('feed.404')}</div>
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const newReviews: Review[] = res.data.map((review: any) => ({
                id: review.id,
                user: {
                    id: review.userId,
                    username: review.user.username,
                    profileImage: review.user.profileImage,
                    role: review.user.role
                },
                rating: review.rating,
                albumImage: review.albumImage,
                albumName: review.albumName,
                artistName: review.artistName,
                year: review.year,
                reviewText: review.reviewText,
                createdAt: review.createdAt
            }))

            setReviews(prev => {
                const ids = new Set(prev?.map(r => r.id))
                const filtered = newReviews.filter(r => !ids.has(r.id))
                return [...(prev ?? []), ...filtered]
            })
            const last = newReviews.at(-1)
            if (last) {
                setLastLoaded(last.id)
            }
            if (cursor) console.log("cursor enviado:", cursor)
            console.log("último carregado:", newReviews[newReviews.length - 1]?.id)
        } finally {
            setIsFetching(false)
        }

    }

    useEffect(() => {
        fetchPosts()
    }, [])

    useEffect(() => {
        function onScroll() {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
                fetchPosts(lastLoaded) // pega os próximos
            }
        }
        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [lastLoaded])



    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">{t('feed.title')}</h2>
            {reviews?.map((review) => (
                <FeedCard
                    key={String(review.id)}
                    id={String(review.id)}
                    username={review.user.username}
                    profileImage={review.user.profileImage}
                    role={review.user.role}
                    rating={review.rating}
                    albumImage={review.albumImage}
                    albumName={review.albumName}
                    artistName={review.artistName}
                    year={review.year}
                    reviewText={review.reviewText}
                    createdAt={review.createdAt}
                />
            ))}
        </div>
    )
}
