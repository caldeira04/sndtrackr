import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card"
import Image from 'next/image';
import { StarIcon } from 'lucide-react';
import { Button } from "./ui/button";
import Link from "next/link";

interface CardProps {
    albumLink: string;
    albumImage: string;
    albumName: string;
    artistName: string;
    year: number;
    reviewText: string;
    createdAt: Date;
    rating: number
}

interface ProfileProps {
    username: string;
    profileImage: string;
    isAdmin: boolean;
}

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
    "user": {
        "id": 1,
        "username": "c4lde1ra",
        "profileImage": "https://res.cloudinary.com/dv1c8yszd/image/upload/v1745351104/sndtrackr/owpo6z46lqiscfin7kin.jpg",
        "isAdmin": true
    }
}

function ProfileDetails({ username, profileImage, isAdmin }: ProfileProps) {
    return (
        <Link href={`/profile/${username}`} className='flex items-center justify-start gap-4 w-full'>
            <Image
                className="rounded-md object-cover"
                src={profileImage}
                alt={`${review.user.username}'s profile image`}
                width={48}
                height={48}
            />
            <div className="flex items-center gap-2">
                {isAdmin ? (
                    <StarIcon fill="#fdc700"
                        className="text-yellow-400"
                        size={16}
                    />
                ) : ("")}
                <span>{username}</span>
            </div>
        </Link>
    )
}

export function ReviewDetails({
    albumLink,
    albumImage,
    albumName,
    artistName,
    year,
    reviewText,
    createdAt,
    rating
}: CardProps) {
    return (
        <Card className='min-w-full max-h-full bg-transparent border-0'>
            <CardHeader className="flex items-center gap-4">
                <ProfileDetails
                    isAdmin={review.user.isAdmin}
                    profileImage={review.user.profileImage}
                    username={review.user.username}
                />
                <span className="opacity-50">{new Date(createdAt).toLocaleDateString()}</span>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 items-center justify-center">
                    <h2 className="opacity-50">{artistName} ({year})</h2>
                    <Image
                        alt={`${albumName}'s cover art`}
                        src={albumImage}
                        width={160}
                        height={160}
                    />
                    <h2>{albumName}</h2>
                    <Button variant="link">
                        <a
                            target="_blank"
                            href={albumLink}
                        >
                            open on spotify
                        </a></Button>
                </div>
                <div className="flex gap-1 items-center justify-center">
                    {[...Array(5)].map((item, _index) => (
                        <StarIcon
                            key={_index}
                            fill={rating <= _index ? "#FFF" : "#0FF"}
                            className={rating <= _index ? "text-white" : "text-primary"}
                        />

                    ))}
                </div>
                <p className="text-main whitespace-pre-wrap">{reviewText}</p>
            </CardContent>
        </Card>
    )
}
