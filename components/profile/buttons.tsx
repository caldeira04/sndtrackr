"use server"
import { toast } from "sonner";
import { EditDialog } from "../account-dialog";
import FollowButton from "./follow-button";

interface CardProps {
    isSelf: boolean;
    isAdmin: boolean;
    isFollowing: boolean;
    followerId: string;
    followingId: string;
}

export default async function Buttons({
    isSelf, isAdmin, isFollowing, followerId, followingId
}: CardProps) {

    return (
        <div>
            {isSelf ? (
                <div className="flex flex-col gap-2 w-full">
                    <EditDialog />
                </div>
            ) : (
                <div className="flex flex-col gap-2 w-full">
                    <FollowButton
                        isFollowing={isFollowing}
                        followerId={String(followerId)}
                        followingId={String(followingId)}
                    />
                </div>
            )}
        </div>
    )
}
