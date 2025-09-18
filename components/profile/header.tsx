import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { StarIcon } from "lucide-react";
import Image from 'next/image';
import { useTranslation } from "react-i18next";

interface CardProps {
    username: string;
    actualName: string;
    profileImage: string;
    bio?: string;
    role: string;
    reviewCount?: number
    reviewAverage?: string
}

export function Header({ username, reviewAverage, reviewCount, actualName, profileImage, bio, role }: CardProps) {
    const { t } = useTranslation()
    return (
        <Card className='min-w-full bg-transparent border-0'>
            <CardHeader className="flex items-center gap-4">
                <Image
                    src={profileImage !== "null" ? profileImage : "https://via.placeholder.com/120"}
                    alt={username}
                    width={120}
                    height={120}
                    className='rounded-md object-cover w-30 h-30'
                />
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <CardTitle className="flex items-center gap-2">
                            {role === "admin" &&
                                <span className="text-yellow-400">
                                    <StarIcon
                                        size={16}
                                        fill='#fcc800'
                                    />
                                </span>
                            }
                            <span>{username}</span>
                        </CardTitle>
                        <CardDescription>({t('profile.aka')} {actualName})</CardDescription>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span>{t('profile.totalReviews')}: {reviewCount}</span>
                        <span>{t('profile.averageRating')}: {reviewAverage}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <p className="text-main whitespace-pre-wrap">{bio}</p>
            </CardContent>
        </Card>
    )
}
