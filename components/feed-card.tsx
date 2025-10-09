import i18n from 'i18next';
import { StarIcon } from 'lucide-react';
import Link from 'next/link';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';

interface CardProps {
    id: string;
    username: string;
    profileImage: string;
    role: string;
    rating: number;
    albumImage?: string;
    albumName?: string;
    artistName?: string;
    year?: number;
    reviewText?: string;
    createdAt: Date;
}

export function FeedCard({ id, username, profileImage, role, rating, albumImage, albumName, artistName, year, reviewText, createdAt }: CardProps) {
    const lang = i18n.language
    const timeAgo = new Date(createdAt).toLocaleDateString(lang, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    })
    return (
        <Link
            href={`/profile/${username}/${id}`}
        >
            <Card className='min-w-full border-0 bg-secondary px-1'>
                <CardHeader>
                    <div className='flex items-center justify-between w-full'>
                        <div className='flex items-center space-x-4'>
                            <Image
                                src={profileImage ?? "https://placehold.jp/150x150.png"}
                                alt={username}
                                width={50}
                                height={50}
                                className='rounded-full w-14 h-14'
                            />
                            <div>
                                <CardTitle className='font-normal text-sm flex items-center gap-2'>
                                    {role === "admin" &&
                                        <StarIcon
                                            fill='#fcc800'
                                            size={12}
                                            className='text-yellow-400'
                                        />
                                    }
                                    {username}
                                </CardTitle>
                                <CardDescription className='text-xs'>
                                    {timeAgo}
                                </CardDescription>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className='flex flex-col gap-4'>
                    {albumImage && albumName && year && artistName &&
                        <div className='flex items-center space-x-4'>
                            <Image
                                src={albumImage}
                                alt={albumName}
                                width={128}
                                height={128}
                            />
                            <div className='flex flex-col gap-2'>
                                <h2 className={`font-bold
                        ${albumName.length < 25
                                        ? "text-lg"
                                        : albumName.length < 35 ?
                                            ""
                                            : "text-sm"}
                        `}>{albumName}</h2>
                                <span className='text-sm opacity-50'>
                                    {artistName} ({year})
                                </span>
                            </div>
                        </div>
                    }
                    <div className='flex flex-col gap-4 w-full'>
                        <div className='flex items-center justify-center w-full'>
                            {[...Array(5)].map((_, index) => (
                                <StarIcon key={index}
                                    size={25}
                                    className={index < rating ? 'text-yellow-400' : 'text-white'}
                                    fill={index < rating ? '#fcc800' : '#FFF'}
                                />
                            ))}
                        </div>
                        {reviewText === "" ? (
                            <>
                            </>
                        ) : (
                            <div className='flex flex-col text-sm w-full'>
                                <span className='text-primary text-4xl self-center'>“</span>
                                <p className='text-white whitespace-pre-wrap'>{reviewText}</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

