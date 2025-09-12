"use client"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { useRouter } from "next/navigation";

interface CardProps {
    type: string;
    userId: number;
    seen: boolean;
    createdAt: string;
    message: string;
    username: string
    profileImage: string
}

export function NotificationCard({ type, userId, seen, createdAt, message, username, profileImage }: CardProps) {
    const router = useRouter();

    return (
        <Card
            className={`
                min-w-full bg-secondary
                ${type === "FOLLOW" && "hover:cursor-pointer"}
                `}
            onClick={type === "FOLLOW" ? () => router.push(`/profile/${username}`) : undefined
            }
        >
            <CardHeader className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    {type === "FOLLOW" && (

                        <Image
                            src={profileImage}
                            alt={"no-pic"}
                            width={64}
                            height={64}
                            className='rounded-md object-cover h-10 w-10'
                        />
                    )}
                    <CardTitle className={`
                    ${type === "FOLLOW" ? "text-main" : "text-primary"}
                    `}>
                        {username}
                    </CardTitle>
                </div>
                {message && (
                    <CardDescription>
                        {message}
                    </CardDescription>
                )}
            </CardHeader>
        </Card >

    )
}
