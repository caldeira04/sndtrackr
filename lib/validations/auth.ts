import { getTranslation } from "../i18n/server";
import { z } from "zod";

const t = getTranslation();

export const registerSchema = z.object({
    username: z.string()
        .min(3, { message: t('forms.usernameTooShort') })
        .max(32, { message: t('forms.usernameTooLong') })
        .trim(),
    actualName: z.string()
        .max(128, { message: t('forms.nameTooLong') })
        .trim()
        .optional(),
    email: z.string()
        .email({ message: t('forms.emailInvalid') })
        .trim(),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: t('forms.fileSizeTooLarge') })
        .optional()
        .nullable(),
    password: z.string()
        .min(8, { message: t('forms.passwordTooShort') })
        .regex(/[a-zA-Z]/, { message: t('forms.passwordOneLetter') })
        .regex(/[0-9]/, { message: t('forms.passwordOneNumber') })
        .regex(/[^a-zA-Z0-9]/, { message: t('forms.passwordOneSpecial') }),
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
        .min(3, { message: t('forms.usernameTooShort') })
        .max(32, { message: t('forms.usernameTooLong') })
        .trim(),
    password: z.string()
        .min(8, { message: t('forms.passwordTooShort') })
})

export type SessionPayload = {
    userId: string
    username: string
    expiresAt: Date
    role: string
}

export const passwordResetSchema = z.object({
    username: z.string()
        .min(3, { message: t('forms.usernameTooShort') })
        .max(32, { message: t('forms.usernameTooLong') })
        .trim(),
    email: z.email({ message: t('forms.emailInvalid') })
        .trim(),
})

export type PasswordResetSchema = z.infer<typeof passwordResetSchema>

export const resetSchema = z.object({
    password: z.string()
        .min(8, { message: t('forms.passwordTooShort') })
        .regex(/[a-zA-Z]/, { message: t('forms.passwordOneLetter') })
        .regex(/[0-9]/, { message: t('forms.passwordOneNumber') })
        .regex(/[^a-zA-Z0-9]/, { message: t('forms.passwordOneSpecial') }),
    verifyPassword: z.string()
}).refine((data) => data.password === data.verifyPassword, {
    message: "as senhas são diferentes",
    path: ["verifyPassword"]
})

export type ResetSchema = z.infer<typeof resetSchema>
