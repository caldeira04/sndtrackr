"use client"
import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card"
import Image from 'next/image';
import { StarIcon } from 'lucide-react';
import { Button } from "./ui/button";
import Link from "next/link";
import { ExportedReview } from "./exported-review";
import { ReviewButtons } from "./review-buttons";

interface CardProps {
    albumId: string
    reviewId: string
    albumLink: string;
    albumImage: string;
    albumName: string;
    artistName: string;
    year: number;
    reviewText: string;
    createdAt: Date;
    rating: number
    username: string;
    profileImage: string;
    role: string;
    isSelf: boolean
}

interface ProfileProps {
    username: string;
    profileImage: string;
    role: string;
    children: React.ReactNode
}

function ProfileDetails({ username, profileImage, role, children }: ProfileProps) {
    return (
        <Link href={`/profile/${username}`} className='flex items-center justify-between gap-4 w-full'>
            <div className="flex items-center gap-3">
                <Image
                    className="rounded-md object-cover w-13 h-13"
                    src={profileImage}
                    alt={`${username}'s profile image`}
                    width={48}
                    height={48}
                />
                <div className="flex items-center gap-2">
                    {role === "admin" && (
                        <StarIcon fill="#fdc700"
                            className="text-yellow-400"
                            size={16}
                        />
                    )}
                    <span>{username}</span>
                </div>
            </div>
            {children}
        </Link>
    )
}

export function ReviewDetails({
    albumId,
    reviewId,
    albumLink,
    albumImage,
    albumName,
    artistName,
    year,
    reviewText,
    createdAt,
    rating,
    username,
    profileImage,
    role,
    isSelf
}: CardProps) {
    const timeAgo = new Date(createdAt).toLocaleDateString('pt', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    })

    return (
        <Card className='min-w-full max-h-full bg-transparent border-0'>
            <CardHeader className="flex items-center gap-4">
                <ProfileDetails
                    role={role}
                    profileImage={profileImage}
                    username={username}
                >
                    <span className="opacity-50">{timeAgo}</span>
                </ProfileDetails>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 items-center justify-center">
                    <Image
                        alt={`${albumName}'s cover art`}
                        src={albumImage}
                        width={320}
                        height={320}
                    />
                    <h2 className="opacity-50">{artistName} ({year})</h2>
                    <h2 className={`font-bold text-center
                        ${albumName.length < 25
                            ? "text-2xl"
                            : albumName.length < 35 ?
                                "text-xl"
                                : "text-lg"}
                        `}>{albumName}</h2>
                    <Button variant="link">
                        <a
                            target="_blank"
                            href={`/album/${albumId}#reviews`}
                        >
                            ver outros reviews
                        </a>
                    </Button>
                    <Button variant="default">
                        <a
                            target="_blank"
                            href={albumLink}
                        >
                            abrir no spotify
                        </a>
                    </Button>
                </div>
                <div className="flex items-center justify-center">
                    {[...Array(5)].map((_, index) => (
                        <StarIcon
                            key={index}
                            size={32}
                            fill={rating <= index ? "#FFF" : "#fcc800"}
                            className={rating <= index ? "text-white" : "text-yellow-400"}
                        />
                    ))}
                </div>
                <p className="text-main whitespace-pre-wrap">{reviewText}</p>
                {
                    isSelf && (
                        <div className="flex w-full justify-between">
                            <ExportedReview
                                albumImage={albumImage}
                                albumName={albumName}
                                artistName={artistName}
                                rating={rating}
                                profileImage={profileImage}
                                year={year}
                                username={username}
                            />
                            <ReviewButtons
                                reviewId={String(reviewId)}
                            />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    )
}
