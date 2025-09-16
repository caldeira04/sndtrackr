import { FeedCard } from "@/components/feed-card"
import Buttons from "@/components/profile/buttons"
import { FollowDialog } from "@/components/profile/follow-dialog"
import { Header } from "@/components/profile/header"
import { Strip } from "@/components/profile/strip"
import LogoutHeader from "@/components/header"
import { PrismaClient } from "@/generated/prisma"
import { getSession } from "@/app/actions/session"

const prisma = new PrismaClient()

export default async function Page(props: { params: Promise<{ username: string }> }) {
    const params = await props.params;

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
            isAdmin: true,
        }
    })

    if (!user) {
        return <div>User not found</div>
    }

    const cookie = await getSession()
    const isSelf = cookie?.userId === String(user.id)

    const reviews = await prisma.post.findMany({
        where: {
            userId: user.id
        },
        orderBy: {
            createdAt: "desc"
        },
        take: 10,
        include: {
            User: {
                select: {
                    username: true,
                    profileImage: true,
                    isAdmin: true
                }
            }
        }

    })

    const followers = await prisma.user.findUnique({
        where: { id: user.id },
        include: {
            Follow_Follow_followingIdToUser: {
                select: {
                    User_Follow_followerIdToUser: {
                        select: {
                            username: true,
                            profileImage: true,
                            isAdmin: true
                        }
                    }
                }
            }
        }
    })

    const followersData = (followers?.Follow_Follow_followingIdToUser
        .map((follow: any) => {
            return follow.User_Follow_followerIdToUser
        })
    )

    const following = await prisma.user.findUnique({
        where: { id: user.id },
        include: {
            Follow_Follow_followerIdToUser: {
                select: {
                    User_Follow_followingIdToUser: {
                        select: {
                            username: true,
                            profileImage: true,
                            isAdmin: true
                        }
                    }
                }
            }
        }
    })

    const followingData = (following?.Follow_Follow_followerIdToUser
        .map((follow: any) => {
            return follow.User_Follow_followingIdToUser
        })
    )

    const username = cookie?.username

    const flatFollowers = followersData?.map((f: any) => {
        return f.username
    })

    const isFollowing = flatFollowers?.includes(username)

    // function handleGetMoreReviews() {
    //     console.log("get more reviews")
    // }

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
                profileImage={user.profileImage}
                bio={user.bio ?? ""}
                isAdmin={user.isAdmin}
            />
            <Strip>
                <div className="flex flex-col gap-1">
                    <FollowDialog
                        users={followersData}
                        which="followers"
                    />
                    <FollowDialog
                        users={followingData}
                        which="following"
                    />
                </div>
                <Buttons
                    isSelf={isSelf}
                    isAdmin={user.isAdmin}
                    isFollowing={isFollowing ?? false}
                    followerId={String(cookie?.userId)}
                    followingId={String(user.id)}

                />
            </Strip>
            <h2 className="text-primary">last reviews for this user</h2>
            {reviews.map((review) => (
                <FeedCard
                    key={review.id}
                    id={String(review.id)}
                    isAdmin={review.User.isAdmin}
                    username={review.User.username}
                    profileImage={review.User.profileImage}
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
