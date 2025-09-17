"use server"

import { ReviewButtons } from "@/components/review-buttons"
import { ReviewDetails } from "@/components/review-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { PrismaClient } from "@prisma/client"
import Link from "next/link"

const prisma = new PrismaClient()

export default async function Page(props: { params: Promise<{ username: string, id: string }> }) {
    const params = await props.params;

    const review = await prisma.post.findUnique({
        where: {
            id: Number(params.id)
        },
        select: {
            id: true,
            rating: true,
            albumLink: true,
            albumImage: true,
            albumName: true,
            artistName: true,
            year: true,
            reviewText: true,
            createdAt: true,
            userId: true,
        },
    })

    if (!review) {
        return <div>Review not found</div>
    }

    const user = await prisma.user.findUnique({
        where: {
            id: review.userId
        },
        select: {
            username: true,
            profileImage: true,
            role: true
        },
    })

    if (!user) {
        return <div>User not found</div>
    }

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
                    <ReviewButtons />

                )
            }
        </div >
    )
}
