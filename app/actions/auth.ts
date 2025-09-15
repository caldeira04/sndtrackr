"use server"
import bcrypt from "bcrypt"
import { registerSchema, formState } from '@/components/account-dialog'
import { PrismaClient } from "@/generated/prisma"
import { v2 as cloudinary } from 'cloudinary'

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
            actualName: actualName ? actualName : "null",
            email,
            password: hashedPassword,
            profileImage: imageUrl ? imageUrl : "null",
        },
    })

    return { user: data }
}
