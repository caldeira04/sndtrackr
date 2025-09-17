"use server"

import { PrismaClient } from "@prisma/client"
import { formSchema } from "@/lib/validations/review"
import { getSession } from "./session"
import { redirect } from "next/navigation"

const prisma = new PrismaClient()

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

    redirect(`/profile/${user?.username}/${data.id}`)

    return {
        success: true,
        data
    }
}
