import { FeedCard } from "@/components/feed-card"
import Buttons from "@/components/profile/buttons"
import { FollowDialog } from "@/components/profile/follow-dialog"
import { Header } from "@/components/profile/header"
import { Strip } from "@/components/profile/strip"
import LogoutHeader from "@/components/header"
import { PrismaClient } from "@/generated/prisma"
import { cookies } from "next/headers"
import { decrypt } from "@/lib/session"
import { getSession } from "@/app/actions/session"

interface User {
    id: number;
    username: string;
    actualName: string;
    profileImage: string;
    bio: string;
    isAdmin: boolean;
}

interface Users {
    following: {
        id: number;
        username: string;
        profileImage: string;
    }[];
    followers: {
        id: number;
        username: string;
        profileImage: string;
    }[];
}

interface Review {
    id: number;
    rating: number;
    albumImage: string;
    albumName: string;
    artistName: string;
    year: number;
    reviewText: string;
    createdAt: string;
    userId: number;
}

const users = {
    "following": [
        {
            "id": 4,
            "username": "Pedromiro",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744743025/sndtrackr/rmetlk7zzewddwhz44ue.jpg"
        },
        {
            "id": 8,
            "username": "Leila",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 10,
            "username": "nalara",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744765438/sndtrackr/kjqo3hlzfqobysb144ku.heic"
        },
        {
            "id": 18,
            "username": "mullerxx",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 30,
            "username": "giu",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744821867/sndtrackr/rx5echypqp4xa28rnitx.jpg"
        },
        {
            "id": 36,
            "username": "theanix",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 38,
            "username": "Max",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744852413/sndtrackr/aw4uhzrinwkxyaqagciu.jpg"
        },
        {
            "id": 39,
            "username": "Pedro7d4",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744853091/sndtrackr/fu8ir8m6popjyl8tua98.png"
        },
        {
            "id": 51,
            "username": "asenateprotti",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745429242/sndtrackr/flbn0lfeece704xnpuo7.jpg"
        },
        {
            "id": 67,
            "username": "nini",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752370198/sndtrackr/erkjxh07zme5wdeases7.jpg"
        },
        {
            "id": 68,
            "username": "willlutas",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752534878/sndtrackr/v6jfr8p68xshvesylcsm.jpg"
        },
        {
            "id": 76,
            "username": "mullerbau",
            "profileImage": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
        },
        {
            "id": 79,
            "username": "numenone",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1755869974/sndtrackr/kbnfnmc83wahkr1isykr.jpg"
        }
    ],
    "followers": [
        {
            "id": 10,
            "username": "nalara",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744765438/sndtrackr/kjqo3hlzfqobysb144ku.heic"
        },
        {
            "id": 18,
            "username": "mullerxx",
            "profileImage": "https://via.placeholder.com/150"
        },
        {
            "id": 30,
            "username": "giu",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744821867/sndtrackr/rx5echypqp4xa28rnitx.jpg"
        },
        {
            "id": 5,
            "username": "Tets",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1744822315/sndtrackr/oevcqnaecmciei75mmsa.jpg"
        },
        {
            "id": 42,
            "username": "Estrelita",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745265207/sndtrackr/qtddxgvsb4njvcoeru4b.webp"
        },
        {
            "id": 49,
            "username": "biic",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745383062/sndtrackr/ngaawvuqkdtfo1hwsrdl.jpg"
        },
        {
            "id": 51,
            "username": "asenateprotti",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745429242/sndtrackr/flbn0lfeece704xnpuo7.jpg"
        },
        {
            "id": 67,
            "username": "nini",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752370198/sndtrackr/erkjxh07zme5wdeases7.jpg"
        },
        {
            "id": 68,
            "username": "willlutas",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1752534878/sndtrackr/v6jfr8p68xshvesylcsm.jpg"
        },
        {
            "id": 76,
            "username": "mullerbau",
            "profileImage": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
        },
        {
            "id": 79,
            "username": "numenone",
            "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1755869974/sndtrackr/kbnfnmc83wahkr1isykr.jpg"
        }
    ]
}

const reviews = [
    {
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
    },
]

const prisma = new PrismaClient()

export default async function Page({ params }: { params: { username: string } }) {
    const { username } = await params

    const user = await prisma.user.findUnique({
        where: {
            username: params.username
        },
        select: {
            id: true,
            username: true,
            actualName: true,
            profileImage: true,
            bio: true,
            isAdmin: true,
        }
    })

    if (!user) {
        return <div>User not found</div>
    }

    const cookie = await getSession()
    const isSelf = cookie?.userId === String(user.id)

    const reviews = await prisma.post.findMany({
        where: {
            userId: user.id
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 10
    })

    function handleGetMoreReviews() {
        console.log("get more reviews")
    }

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            {isSelf ? (
                <LogoutHeader>
                    <h2 className="text-primary">{isSelf ? "your profile" : `${user.username}'s profile`}</h2>
                </LogoutHeader>
            ) : (
                <h2 className="text-primary">{`${user.username}'s profile`}</h2>

            )}
            <Header
                username={user.username}
                actualName={user.actualName}
                profileImage={user.profileImage}
                bio={user.bio ?? ""}
                isAdmin={user.isAdmin}
            />
            <Strip>
                <div className="flex flex-col gap-1">
                    <FollowDialog
                        users={users.followers}
                        which="followers"
                    />
                    <FollowDialog
                        users={users.following}
                        which="following"
                    />
                </div>
                <Buttons
                    isSelf={isSelf}
                    isAdmin={user.isAdmin}
                />
            </Strip>
            <h2 className="text-primary">last reviews for this user</h2>
            {reviews.map((review) => (
                <FeedCard
                    key={review.id}
                    id={String(review.id)}
                    rating={review.rating}
                    albumImage={review.albumImage}
                    albumName={review.albumName}
                    artistName={review.artistName}
                    year={review.year}
                    reviewText={review.reviewText ?? ""}
                    createdAt={review.createdAt}
                />
            ))}
        </div>
    )
}
