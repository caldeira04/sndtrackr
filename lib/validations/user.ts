import { z } from "zod";
import { getTranslation } from "../i18n/server";

const t = getTranslation()

export const editSchema = z.object({
    actualName: z.string()
        .max(128, { message: t('forms.nameTooLong') })
        .trim()
        .optional(),
    profileImage: z.instanceof(File)
        .refine((file) => file.size < 5 * 1024 * 1024, { message: t('forms.fileSizeTooLarge') })
        .optional()
        .nullable(),
    bio: z.string()
        .max(256)
        .optional()
})

