import { FeedCard } from "@/components/feed-card"

interface Review {
    id: number
    user: {
        id: number
        username: string
        profileImage: string
        isAdmin: boolean
    }
    rating: number
    albumImage: string
    albumName: string
    artistName: string
    year: number
    reviewText: string
    createdAt: string
}

const reviews: Review[] = []

export default function Feed() {
    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            <h2 className="text-primary">friend's activity</h2>
            {reviews.map((review) => (
                <FeedCard
                    id={String(review.id)}
                    key={review.id}
                    username={review.user.username}
                    profileImage={review.user.profileImage}
                    isAdmin={review.user.isAdmin}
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
