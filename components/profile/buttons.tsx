"use server"
import Link from "next/link";
import { EditDialog } from "../account-dialog";
import { Button } from "../ui/button";
import FollowButton from "./follow-button";

interface CardProps {
    isSelf: boolean;
    isFollowing: boolean;
    followerId: string;
    followingId: string;
    actualName: string | null;
    bio: string | null;
    isAdmin: boolean;
}

export default async function Buttons({
    isSelf, isAdmin, isFollowing, followerId, followingId, actualName, bio
}: CardProps) {

    return (
        <div>
            {isSelf && (
                <div className="flex flex-col gap-2 w-full">
                    <EditDialog
                        actualName={actualName}
                        bio={bio ?? ""}
                    />
                </div>
            )}
            {isAdmin && isSelf && (
                <div className="flex flex-col gap-2 w-full py-2">
                    <Button variant="outline" asChild>
                        <Link
                            href="/admin"
                            className="text-primary"
                        >
                            admin panel
                        </Link>
                    </Button>
                </div>
            )}
            {!isSelf && (
                <div className="flex flex-col gap-2 w-full">
                    <FollowButton
                        initialIsFollowing={isFollowing}
                        followerId={String(followerId)}
                        followingId={String(followingId)}
                    />
                </div>
            )}
        </div >
    )
}
