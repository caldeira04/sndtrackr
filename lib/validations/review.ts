import { z } from "zod"
import { getTranslation } from "../i18n/server"

const t = getTranslation()

export const formSchema = z.object({
    rating: z.string(),
    reviewText: z.string().min(0).max(256, {
        message: t('forms.reviewTooLong')
    })
        .optional()
})
