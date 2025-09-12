"use client"
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { useRouter } from "next/navigation";

interface CardProps {
    username: string;
    profileImage: string;
}

export function ExploreCard({ username, profileImage }: CardProps) {
    const router = useRouter();

    return (
        <Card
            className='min-w-full bg-secondary'
            onClick={() => router.push(`/profile/${username}`)}
        >
            <CardHeader className="flex items-center gap-4">
                <Image
                    src={profileImage}
                    alt={username}
                    width={64}
                    height={64}
                    className='rounded-md object-cover h-10 w-10'
                />
                <CardTitle>
                    {username}
                </CardTitle>
            </CardHeader>
        </Card>
    )
}

