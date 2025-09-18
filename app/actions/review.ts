"use server"

import { PrismaClient } from "@prisma/client"
import { formSchema } from "@/lib/validations/review"
import { getSession } from "./session"

const prisma = new PrismaClient()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createReview(formData: FormData, body: any) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to create a review"
            }
        }
    }

    const userId = session.userId
    const validatedFields = formSchema.safeParse({
        rating: formData.get('rating'),
        reviewText: formData.get('reviewText'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { albumId, albumLink, albumName, artistName, albumImage, year } = body
    const { rating, reviewText } = validatedFields.data

    const existing = await prisma.post.findFirst({
        where: {
            albumId: albumId,
            userId: String(userId)
        }
    })

    if (existing) {
        return {
            errors: {
                "review": "you have already reviewed this album"
            }
        }
    }

    const data = await prisma.post.create({
        data: {
            user: {
                connect: {
                    id: String(userId)
                }
            },
            albumId: albumId,
            reviewText: reviewText ?? "",
            rating: Number(rating),
            albumImage,
            albumName,
            artistName,
            year: Number(year),
            albumLink
        },
    })

    const user = await prisma.user.findUnique({
        where: {
            id: String(userId)
        },
        select: {
            username: true,
        }
    })

    if (!user) {
        return {
            errors: {
                "user": "User not found"
            }
        }
    }

    return {
        success: true,
        data,
        redirect: `/profile/${user?.username}/${data.id}`
    }
}

export async function getReview(reviewId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to get a review"
            }
        }
    }
    const userId = session.userId
    if (!userId) {
        return {
            errors: {
                "session": "You must be logged in to get a review"
            }
        }
    }

    try {

        const review = await prisma.post.findUnique({
            where: {
                id: Number(reviewId)
            },
            select: {
                id: true,
                rating: true,
                albumLink: true,
                albumImage: true,
                albumName: true,
                artistName: true,
                year: true,
                reviewText: true,
                createdAt: true,
                userId: true,
            },
        })

        if (!review) return {
            errors: {
                "review": "Review not found"
            }
        }

        const user = await prisma.user.findUnique({
            where: {
                id: review.userId
            },
            select: {
                username: true,
                profileImage: true,
                role: true
            },
        })

        if (!user) return {
            errors: {
                "user": "User not found"
            }
        }

        return {
            success: true,
            data: {
                review,
                user
            }
        }

    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": "Something went wrong while fetching review"
            }
        }
    }

}

export async function editReview(formData: FormData, reviewId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to edit a review"
            }
        }
    }

    const validatedFields = formSchema.safeParse({
        rating: formData.get('rating'),
        reviewText: formData.get('reviewText'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }
    try {
        const data = await prisma.post.update({
            where: {
                id: Number(reviewId)
            },
            data: {
                rating: Number(validatedFields.data.rating),
                reviewText: validatedFields.data.reviewText
            }
        })

        return {
            success: true,
            data
        }
    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": "Something went wrong while editing review"
            }
        }
    }
}

export async function deleteReview(reviewId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": "You must be logged in to delete a review"
            }
        }
    } else {
        const userId = session.userId
        const data = await prisma.post.delete({
            where: {
                id: Number(reviewId),
                userId: String(userId)
            }
        })

        return {
            success: true,
            data
        }
    }
}
