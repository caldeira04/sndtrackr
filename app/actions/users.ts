"use server"

import { PrismaClient } from "@prisma/client"
import { getSession } from "./session"
import { editSchema } from "@/lib/validations/user"
import { v2 as cloudinary } from 'cloudinary'
import { getTranslation } from "@/lib/i18n/server"
import { success } from "zod"

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const prisma = new PrismaClient()
const t = getTranslation()

export async function getUser(username: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }

    try {
        const user = await prisma.user.findUnique({
            where: {
                username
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
            return {
                errors: {
                    "user": t('users.error.user')
                }
            }
        }

        if (user.id === session.userId) {
            return {
                success: true,
                data: user,
                isSelf: true
            }
        } else {
            return {
                success: true,
                data: user,
            }
        }

    } catch (error) {
        console.error(error)
        return {
            errors: {
                "database": t('users.error.fetch')
            }
        }
    }
}

export async function getUsers(query: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }

    const userId = session.userId
    const users = await prisma.user.findMany({
        where: {
            OR: [
                {
                    username: {
                        contains: query,
                        mode: "insensitive"
                    }
                },
                {
                    actualName: {
                        contains: query,
                        mode: "insensitive"
                    }
                }
            ],
            NOT: {
                id: String(userId)
            }
        },
        select: {
            username: true,
            profileImage: true,
            id: true
        }
    })

    return {
        success: true,
        data: users
    }
}

export async function adminGetUsers() {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }

    if (session.role !== "admin") {
        return {
            errors: {
                "notAdmin": t('admin.notAdmin')
            }
        }
    }

    const users = await prisma.user.findMany({
        select: {
            username: true,
            email: true,
            role: true,
            id: true,
            createdAt: true,
            _count: {
                select: {
                    posts: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    return {
        success: true,
        data: users
    }
}

export async function editUser(formData: FormData) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }

    const userId = session.userId
    const validatedFields = editSchema.safeParse({
        actualName: formData.get('actualName'),
        profileImage: formData.get('profileImage'),
        bio: formData.get('bio')
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { actualName, profileImage, bio } = validatedFields.data

    let imageUrl: string | null = null

    if (profileImage) {
        const bytes = await profileImage.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const uploaded = await new Promise<any>((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: 'sndtrackr',
                    resource_type: 'image',
                },
                (err, result) => {
                    if (err) reject(err)
                    else resolve(result)
                }
            )
            stream.end(buffer)
        })

        imageUrl = uploaded.url
    }

    try {

        const data = await prisma.user.update({
            where: {
                id: String(userId)
            },
            data: {
                actualName,
                profileImage: imageUrl ?? "https://placehold.jp/150x150.png",
                bio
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
                "database": t('users.error.fetch')
            }
        }
    }
}

export async function deleteUser(userId: string) {
    const session = await getSession()
    if (!session) {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }
    if (session.role !== "admin") {
        return {
            errors: {
                "session": t('users.error.session')
            }
        }
    }

    try {
        const user = await prisma.user.delete({
            where: {
                id: userId
            },
            select: {
                username: true
            }
        })

        return {
            success: true,
            deletedUser: user.username
        }
    } catch (error) {
        throw new Error("error while trying to delete user")
    }
}
