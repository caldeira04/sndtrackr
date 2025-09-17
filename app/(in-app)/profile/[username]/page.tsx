import { FeedCard } from "@/components/feed-card"
import Buttons from "@/components/profile/buttons"
import { FollowDialog } from "@/components/profile/follow-dialog"
import { Header } from "@/components/profile/header"
import { Strip } from "@/components/profile/strip"
import LogoutHeader from "@/components/header"
import { PrismaClient } from "@prisma/client"
import { getSession } from "@/app/actions/session"

const prisma = new PrismaClient()

export default async function Page(props: { params: Promise<{ username: string }> }) {
    const params = await props.params;

    const cookie = await getSession()
    const viewerId = cookie?.userId

    const user = await prisma.user.findUnique({
        where: {
            username: params.username
        },
        select: {
            id: true,
            username: true,
            actualName: true,
            profileImage: true,
            bio: true,
            role: true,
            followers: {
                select: {
                    follower: {
                        select: {
                            id: true,
                            username: true,
                            profileImage: true,
                        }
                    }
                }
            }, following: {
                select: {
                    following: {
                        select: {
                            id: true,
                            username: true,
                            profileImage: true,
                        }
                    }
                }
            }
        }
    })

    if (!user) {
        return <div>User not found</div>
    }

    const isSelf = cookie?.userId === user.id

    const isFollowing = !!user.followers?.find(f => f.follower?.id === viewerId)

    const followerList = user.followers
        .map(f => f.follower)
        .filter((u): u is { id: string; username: string; profileImage: string | null } => !!u)
    const followingList = user.following
        .map(f => f.following)
        .filter((u): u is { id: string; username: string; profileImage: string | null } => !!u)

    const reviews = await prisma.post.findMany({
        where: {
            userId: user.id
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 10,
        include: {
            user: {
                select: {
                    username: true,
                    profileImage: true,
                    role: true
                }
            }
        }

    })

    return (
        <div className="w-full flex flex-col gap-4 pb-24">
            {isSelf ? (
                <LogoutHeader>
                    <h2 className="text-primary">{isSelf ? "your profile" : `${user.username}'s profile`}</h2>
                </LogoutHeader>
            ) : (
                <h2 className="text-primary">{`${user.username}'s profile`}</h2>

            )}
            <Header
                username={user.username}
                actualName={user.actualName}
                profileImage={user.profileImage ?? ""}
                bio={user.bio ?? ""}
                role={user.role}
                reviewAverage={reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length}
                reviewCount={reviews.length}
            />
            <Strip>
                <div className="flex flex-col gap-1">
                    <FollowDialog
                        users={followerList}
                        which="followers"
                    />
                    <FollowDialog
                        users={followingList}
                        which="following"
                    />
                </div>
                <Buttons
                    isSelf={isSelf}
                    role={user.role}
                    isFollowing={isFollowing}
                    followerId={String(cookie?.userId)}
                    followingId={String(user.id)}
                    actualName={user.actualName}
                    bio={user.bio}
                />
            </Strip>
            <h2 className="text-primary">last reviews for this user</h2>
            {reviews.map((review) => (
                <FeedCard
                    key={review.id}
                    id={String(review.id)}
                    role={review.user?.role ?? "user"}
                    username={review.user?.username ?? ""}
                    profileImage={review.user?.profileImage ?? ""}
                    rating={review.rating}
                    albumImage={review.albumImage}
                    albumName={review.albumName}
                    artistName={review.artistName}
                    year={review.year}
                    reviewText={review.reviewText ?? ""}
                    createdAt={review.createdAt}
                />
            ))}
        </div>
    )
}
