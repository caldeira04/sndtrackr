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

    async function fetchPosts() {
        const res = await getFollowingFeed()
        if (!res.success) {
            return <div>{t('feed.404')}</div>
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const reviews: Review[] = res.data.map((review: any) => ({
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

        setReviews(reviews)
    }

    useEffect(() => {
        fetchPosts()
    }, [])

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
