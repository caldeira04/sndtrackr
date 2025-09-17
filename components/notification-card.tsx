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
    role: string
}

export function NotificationCard({ type, message, username, profileImage }: CardProps) {
    const router = useRouter();

    return (
        <Card
            className={`
                min-w-full bg-secondary
                ${type === "follow" && "hover:cursor-pointer"}
                `}
            onClick={type === "follow" ? () => router.push(`/profile/${username}`) : undefined
            }
        >
            <CardHeader className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    {type === "follow" && (
                        <Image
                            src={profileImage}
                            alt={"no-pic"}
                            width={64}
                            height={64}
                            className='rounded-md object-cover h-10 w-10'
                        />
                    )}
                    <CardTitle className={`
                    ${type === "follow" ? "text-main" : "text-primary"}
                    `}>
                        {username}
                    </CardTitle>
                    {message}
                </div>
            </CardHeader>
        </Card >

    )
}
