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
    username?: string;
    profileImage?: string;
    role?: string;
    rating: number;
    albumImage: string;
    albumName: string;
    artistName: string;
    year: number;
    reviewText: string;
    createdAt: string;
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
                    {username && profileImage ? (
                        <div className='flex items-center justify-between w-full'>
                            <div className='flex items-center space-x-4'>
                                <Image
                                    src={profileImage}
                                    alt={username}
                                    width={50}
                                    height={50}
                                    className='rounded-full'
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
                                    <CardDescription className='flex items-center pt-2'>
                                        {[...Array(5)].map((_, index) => (
                                            <StarIcon key={index}
                                                size={20}
                                                className={index < rating ? 'text-primary' : 'text-white'}
                                                fill={index < rating ? '#0FF' : '#FFF'}
                                            />
                                        ))}
                                    </CardDescription>
                                </div>
                            </div>
                            <p className='opacity-50 text-xs'>{timeAgo}</p>
                        </div>
                    ) : (
                        <div className='flex items-center justify-between w-full'>
                            <div className='flex items-center space-x-4'>
                                <div>
                                    <CardTitle className='flex items-center pt-4'>
                                        {[...Array(5)].map((_, index) => (
                                            <StarIcon key={index}
                                                className={index < rating ? 'text-primary' : 'text-white'}
                                                fill={index < rating ? '#0FF' : '#FFF'}
                                            />
                                        ))}
                                    </CardTitle>
                                </div>
                            </div>
                            <p className='opacity-50 text-xs'>{timeAgo}</p>
                        </div>
                    )}
                </CardHeader>
                <CardContent className='flex flex-col gap-4'>
                    <div className='flex items-center space-x-4'>
                        <Image
                            src={albumImage}
                            alt={albumName}
                            width={64}
                            height={64}
                        />
                        <div className='flex flex-col gap-2'>
                            <span className='font-normal text-sm'>{albumName}</span>
                            <span className='text-xs opacity-50'>
                                {artistName} ({year})
                            </span>
                        </div>
                    </div>
                    <div>
                        {reviewText === "" ? (
                            <>
                            </>
                        ) : (
                            <p className='text-primary text-4xl'>“</p>
                        )}
                        <p className='text-white whitespace-pre-wrap'>{reviewText}</p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

