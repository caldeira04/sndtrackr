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
import { ExportedReview, ExportedReviewHandle } from "./exported-review";
import { useRef } from "react";
import { ReviewButtons } from "./review-buttons";

interface CardProps {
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
}

function ProfileDetails({ username, profileImage, role }: ProfileProps) {
    return (
        <Link href={`/profile/${username}`} className='flex items-center justify-start gap-4 w-full'>
            <Image
                className="rounded-md object-cover"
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
        </Link>
    )
}

export function ReviewDetails({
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
    const reviewRef = useRef<ExportedReviewHandle | null>(null)

    return (
        <Card className='min-w-full max-h-full bg-transparent border-0'>
            <CardHeader className="flex items-center gap-4">
                <ProfileDetails
                    role={role}
                    profileImage={profileImage}
                    username={username}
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
                    {[...Array(5)].map((_, index) => (
                        <StarIcon
                            key={index}
                            fill={rating <= index ? "#FFF" : "#0FF"}
                            className={rating <= index ? "text-white" : "text-primary"}
                        />
                    ))}
                </div>
                <p className="text-main whitespace-pre-wrap">{reviewText}</p>
                {
                    isSelf && (
                        <ReviewButtons
                            reviewRef={reviewRef}
                            reviewId={String(reviewId)}
                        />
                    )
                }
            </CardContent>
            <div className="absolute left-[-9999px] top-[-9999px]">
                <ExportedReview
                    albumImage={albumImage}
                    albumName={albumName}
                    artistName={artistName}
                    rating={rating}
                    profileImage={profileImage}
                    year={year}
                    username={username}
                    ref={reviewRef}
                />
            </div>
        </Card>
    )
}
