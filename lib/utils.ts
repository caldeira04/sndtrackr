import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function mapFollows(follows: any, which: "followers" | "following") {
    if (which === "following") {
        return follows
            .Follow_Follow_followingIdToUser
            .map((follow: any) => {
                return follow.User_Follow_followerIdToUser
            })
    } else {
        return follows
            .Follow_Follow_followerIdToUser
            .map((follow: any) => {
                return follow.User_Follow_followingIdToUser
            })
    }
}
