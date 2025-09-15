import bcrypt from "bcrypt"
import { registerSchema, formState } from '@/components/account-dialog'

export async function signup(state: formState, formData: FormData) {
    const validatedFields = registerSchema.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors
        }
    }

    const { username, email, password } = validatedFields.data
    const hashedPassword = await bcrypt.hash(password, 10)
}
