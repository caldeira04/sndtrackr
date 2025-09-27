"use server"
import bcrypt from "bcrypt"
import { registerSchema, formState, loginSchema, passwordResetSchema, resetSchema } from '@/lib/validations/auth'
import { PrismaClient } from "@prisma/client"
import { v2 as cloudinary } from 'cloudinary'
import { createSession } from "@/app/actions/session"
import { getTranslation } from "@/lib/i18n/server"
import { randomBytes } from "crypto"
import { resend } from "@/lib/resend"
import { ResetPasswordTemplate } from "@/components/email-template"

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

    const role = "user"

    const data = await prisma.user.create({
        data: {
            username,
            actualName: actualName ? actualName : "",
            email,
            password: hashedPassword,
            profileImage: imageUrl ?? "https://placehold.jp/150x150.png",
            role
        },
    })

    await resend.emails.send({
        to: ['jp.caldeira04@gmail.com'],
        from: 'log <log@sndtrackr.app>',
        subject: "novo usuário",
        text: `novo usuário no aplicativo: ${username}`
    })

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

export async function resetPasswordEmail(state: formState, formData: FormData) {
    const validatedFields = passwordResetSchema.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { username, email } = validatedFields.data

    const user = await prisma.user.findUnique({
        where: {
            username,
            email
        }
    })

    if (!user) {
        return {
            errors: {
                username: "não foi possível encontrar este usuário"
            }
        }
    }

    const token = randomBytes(32).toString("hex")
    const expires = new Date(Date.now() + 1000 * 60 * 60)

    const resetToken = await prisma.passwordResetTokens.create({
        data: {
            expires,
            userId: user.id,
            used: false,
            token,
        }
    })

    if (!resetToken) {
        return {
            errors: {
                resetToken: "ocorreu um erro ao processar sua solicitação, tente novamente mais tarde"
            }
        }
    }

    const resetUrl = `https://www.sndtrackr.app/reset-password?token=${token}`

    await resend.emails.send({
        from: 'sndtrackr <noreply@sndtrackr.app>',
        to: [user.email],
        subject: 'sndtrackr: redefinição de senha',
        react: ResetPasswordTemplate({ username: user.username, resetUrl })
    })

    return {
        success: true
    }

}

export async function resetPassword(state: formState, data: FormData, token: string) {

    const validatedFields = resetSchema.safeParse({
        password: data.get('password'),
        verifyPassword: data.get('verifyPassword')
    })

    if (!validatedFields.success) {
        return {
            errors: {
                password: "ocorreu um erro ao validar sua senha"
            }
        }
    }

    const { password } = validatedFields.data

    const user = await prisma.passwordResetTokens.findUnique({
        where: {
            token,
            used: false
        },
        select: {
            userId: true,
            used: true
        }
    })

    if (!user) {
        return {
            errors: {
                user: "não foi possível validar este token, tente novamente mais tarde"
            }
        }
    }

    if (user.used) {
        return {
            errors: {
                user: "não foi possível validar este token, tente novamente mais tarde"
            }
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
        where: {
            id: user.userId
        },
        data: {
            password: hashedPassword
        }
    })

    return {
        success: true,
    }

}
