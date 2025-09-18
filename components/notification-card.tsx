"use client"
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { getTranslation } from "@/lib/i18n/server";
import Image from 'next/image';
import { useRouter } from "next/navigation";

interface CardProps {
    type: string;
    userId: string;
    seen: boolean;
    createdAt: Date;
    message: string;
    username: string
    profileImage: string | null
    role: string
}

export function NotificationCard({ type, username, profileImage }: CardProps) {
    const t = getTranslation()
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
                    {type === "follow" && profileImage ? (
                        <Image
                            src={profileImage}
                            alt={"no-pic"}
                            width={64}
                            height={64}
                            className='rounded-md object-cover h-10 w-10'
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-md bg-primary"></div>
                    )}
                    <CardTitle className={`
                    ${type === "follow" ? "text-main" : "text-primary"}
                    `}>
                        {username}
                    </CardTitle>
                    {t(`notifications.${type}`)}
                </div>
            </CardHeader>
        </Card >

    )
}
