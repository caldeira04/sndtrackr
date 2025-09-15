"use server"

import { ReviewButtons } from "@/components/review-buttons"
import { ReviewDetails } from "@/components/review-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { PrismaClient } from "@/generated/prisma"
import Link from "next/link"

const review = {
    "id": 207,
    "rating": 5,
    "albumImage": "https://i.scdn.co/image/ab67616d0000b273bbf35173afc8f6ae9041b6c3",
    "albumName": "Getz/Gilberto",
    "artistName": "Stan Getz",
    "albumId": "73ZRKdD3Ds43IjHrhKgucY",
    "albumLink": "https://open.spotify.com/album/73ZRKdD3Ds43IjHrhKgucY",
    "year": 1964,
    "reviewText": "nao consigo acreditar que nao tinha feito esse ainda… tudo nesse lp eh tao perfeito; violão e vocal do joao somado com o piano do tom e o grupo do stan fazem o cara afundar numa melancolia tao “moody” mas ao mesmo tempo tao gostosa\nacho que esse foi um dos álbuns que mudou minha vida de fato",
    "createdAt": "2025-09-13T13:43:57.378Z",
    "userId": 1,
    "username": "c4lde1ra"
}

const prisma = new PrismaClient()

export default async function Page({ params }: { params: { username: string, id: string } }) {

    const review = await prisma.post.findUnique({
        where: {
            id: Number(params.id)
        },
        select: {
            id: true,
            rating: true,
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
            isAdmin: true
        },
    })

    if (!user) {
        return <div>User not found</div>
    }

    const isSelf = true
    const history = window.document.referrer
    return (
        <div className="pb-24 col">
            <Link href={`/profile/${params.username}`}>
                <Button variant="link">
                    <ArrowLeft /> return to {
                        history.includes("profile") ? "profile" : "feed"
                    }
                </Button>
            </Link>
            <Button variant="link">
                <ArrowLeft /> return to {
                    history.includes("profile") ? "profile" : "feed"
                }
            </Button>
            <ReviewDetails
                albumLink={review.albumLink}
                albumImage={review.albumImage}
                albumName={review.albumName}
                artistName={review.artistName}
                year={review.year}
                reviewText={review.reviewText}
                createdAt={review.createdAt}
                rating={review.rating}
            />
            {
                isSelf && (
                    <ReviewButtons />

                )
            }
        </div >
    )
}
