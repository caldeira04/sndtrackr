"use server"
import { toast } from "sonner";
import { EditDialog } from "../account-dialog";
import FollowButton from "./follow-button";

interface CardProps {
    isSelf: boolean;
    role: string;
    isFollowing: boolean;
    followerId: string;
    followingId: string;
}

export default async function Buttons({
    isSelf, role, isFollowing, followerId, followingId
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
                        initialIsFollowing={isFollowing}
                        followerId={String(followerId)}
                        followingId={String(followingId)}
                    />
                </div>
            )}
        </div>
    )
}
