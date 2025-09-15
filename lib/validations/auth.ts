import { z } from "zod";

export const registerSchema = z.object({
    username: z.string()
        .min(3, { message: "Username is too short" })
        .max(32, { message: "Username is too long" })
        .trim(),
    actualName: z.string()
        .max(128, { message: "Name is too long" })
        .trim()
        .optional(),
    email: z.string()
        .email({ message: 'Please provide a valid email' }),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: "File size must be less than 5MB" })
        .optional()
        .nullable(),
    password: z.string()
        .min(8, { message: 'Be at least 8 characters long' })
        .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
        .regex(/[0-9]/, { message: 'Contain at least one number.' })
        .regex(/[^a-zA-Z0-9]/, {
            message: 'Contain at least one special character.',
        }),
})

export type RegisterSchema = z.infer<typeof registerSchema>

export type formState =
    | {
        errors?: {
            name?: string[]
            email?: string[]
            password?: string[]
        }
        message?: string
    }
    | undefined


export const loginSchema = z.object({
    username: z.string()
        .min(3, { message: "Username is too short" })
        .max(32, { message: "Username is too long" }),
    password: z.string()
        .min(8, { message: "Password is too short" })
        .max(64, { message: "Password is too long" }),
})

export type SessionPayload = {
    userId: string
    username: string
    expiresAt: Date
}
