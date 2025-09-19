"use server"
import bcrypt from "bcrypt"
import { registerSchema, formState, loginSchema } from '@/lib/validations/auth'
import { PrismaClient } from "@prisma/client"
import { v2 as cloudinary } from 'cloudinary'
import { createSession } from "@/app/actions/session"
import { getTranslation } from "@/lib/i18n/server"

const t = getTranslation()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const prisma = new PrismaClient()

export async function signup(state: formState, formData: FormData) {
    const validatedFields = registerSchema.safeParse({
        username: formData.get('username'),
        actualName: formData.get('actualName'),
        email: formData.get('email'),
        password: formData.get('password'),
        profileImage: formData.get('profileImage'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { username, actualName, email, password, profileImage } = validatedFields.data
    const hashedPassword = await bcrypt.hash(password, 10)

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

    const data = await prisma.user.create({
        data: {
            username,
            actualName: actualName ? actualName : "",
            email,
            password: hashedPassword,
            profileImage: imageUrl ?? "https://placehold.jp/150x150.png",
            role: "user",
        },
    })

    const role = "user"

    await createSession(String(data.id), username, role)
    return {
        success: true,
    }
}

export async function login(state: formState, formData: FormData) {
    const validatedFields = loginSchema.safeParse({
        username: formData.get('username'),
        password: formData.get('password'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { username, password } = validatedFields.data

    const user = await prisma.user.findUnique({
        where: {
            username
        },
        select: {
            id: true,
            username: true,
            password: true,
            role: true
        }
    })

    if (!user) {
        return {
            errors: {
                username: t('login.error.invalid'),
            }
        }
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return {
            errors: {
                password: t('login.error.invalid'),
            }
        }
    }

    await createSession(String(user.id), user.username, user.role)
    return {
        success: true,
        data: user.username
    }
}
