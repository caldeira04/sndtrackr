"use client"

import { getReview } from "@/app/actions/review"
import { ReviewButtons } from "@/components/review-buttons"
import { ReviewDetails } from "@/components/review-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default async function Page(props: { params: Promise<{ username: string, id: string }> }) {
    const [editing, setEditing] = useState(false)
    const params = await props.params;

    const res = await getReview(params.id)

    if (!res.success) {
        return <div>error fetching review</div>
    }

    const { review, user } = res.data

    const isSelf = true
    return (
        <div className="pb-24 w-full">
            <Link href={`/profile/${params.username}`}>
                <Button variant="link">
                    <ArrowLeft /> return to profile
                </Button>
            </Link>
            <ReviewDetails
                albumLink={review.albumLink!}
                albumImage={review.albumImage}
                albumName={review.albumName}
                artistName={review.artistName}
                year={review.year}
                reviewText={review.reviewText ?? ""}
                createdAt={review.createdAt}
                rating={review.rating}
                username={user.username}
                profileImage={user.profileImage ?? ""}
                role={user.role}
            />
            {
                isSelf && (
                    <ReviewButtons
                        reviewId={String(review.id)}
                    />
                )
            }
        </div >
    )
}
