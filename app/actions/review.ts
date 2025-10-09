"use server"

import { PrismaClient } from "@prisma/client"
import { formSchema } from "@/lib/validations/review"
import { getSession } from "./session"
import { getTranslation } from "@/lib/i18n/server"
import { resend } from "@/lib/resend"
import { NewReviewTemplate } from "@/components/email-template"

const prisma = new PrismaClient()
const t = getTranslation()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createReview(formData: FormData, body: any) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('log.error.session')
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
                "review": t('log.error.existing')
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
                "user": t('log.error.user')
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
            errors: t('log.error.session')
        }
    }
    const userId = session.userId
    if (!userId) {
        return {
            errors: t('log.error.session')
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
                "review": t('log.error.404')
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
                "user": t('log.error.user')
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
                "database": t('log.error.fetch')
            }
        }
    }

}

export async function getReviewsForUser(userId: string, cursor?: number, limit = 20) {
    const reviews = await prisma.post.findMany({
        where: {
            userId
        },
        orderBy: {
            createdAt: "desc"
        },
        include: {
            user: {
                select: {
                    username: true,
                    profileImage: true,
                    role: true
                }
            }
        },
        take: limit,
        skip: cursor ? 1 : 0,
        ...(cursor && { cursor: { id: cursor } })
    })

    return {
        success: true,
        data: reviews
    }
}

export async function getReviewsForAlbum(albumId: string) {
    const session = await getSession()

    if (!session) {
        return {
            errors: {
                "session": t('log-session-error')
            }
        }
    }

    const reviews = prisma.post.findMany({
        where: {
            albumId
        },
        orderBy: {
            createdAt: "desc"
        },
        include: {
            user: {
                select: {
                    username: true,
                    profileImage: true,
                    role: true
                }
            }
        },
    })

    return {
        success: true,
        data: reviews
    }
}

export async function editReview(formData: FormData, reviewId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('log.error.session')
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
                "database": t('log.error.fetch')
            }
        }
    }
}

export async function deleteReview(reviewId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('log.error.session')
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
