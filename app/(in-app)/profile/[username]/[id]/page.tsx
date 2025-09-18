"use server"

import { getReview } from "@/app/actions/review"
import { ReviewButtons } from "@/components/review-buttons"
import { ReviewDetails } from "@/components/review-details"
import { Button } from "@/components/ui/button"
import { decrypt } from "@/lib/session"
import { ArrowLeft } from "lucide-react"
import { cookies } from "next/headers"
import Link from "next/link"

export default async function Page(props: { params: Promise<{ username: string, id: string }> }) {
    const params = await props.params;
    const res = await getReview(params.id)

    const cookie = (await cookies()).get('session')?.value
    if (!cookie) return <div>error fetching session</div>
    const session = await decrypt(cookie)
    const username = session?.username
    if (!username) return <div>error fetching session</div>

    const isSelf = username === params.username

    if (!res.success) {
        return <div>error fetching review</div>
    }

    const { review, user } = res.data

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
