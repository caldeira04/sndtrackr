import { z } from "zod"

export const formSchema = z.object({
    rating: z.string(),
    reviewText: z.string().min(0).max(256, {
        message: "review must be at max 256 characters long"
    })
        .optional()
})
