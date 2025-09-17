"use client"
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CardProps {
    username: string;
    profileImage: string;
}

export function ExploreCard({ username, profileImage }: CardProps) {
    const router = useRouter();

    return (
        <Link href={`/profile/${username}`}>
            <Card
                className='min-w-full bg-secondary'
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
        </Link>
    )
}

