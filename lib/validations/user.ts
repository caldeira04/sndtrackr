import { z } from "zod";

export const editSchema = z.object({
    actualName: z.string()
        .min(3, { message: "Name is too short" })
        .max(128, { message: "Name is too long" }),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: "File size must be less than 5MB" })
        .optional()
        .nullable(),
    bio: z.string()
        .min(0)
        .max(256)
        .optional()
        .nullable()
})

