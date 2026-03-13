import { z } from "zod";

import { roleSchema } from "./common";

export const userSummarySchema = z.object({
  id: z.string(),
  username: z.string(),
  actualName: z.string(),
  profileImage: z.string().nullable(),
  bio: z.string().nullable(),
  role: roleSchema,
  createdAt: z.string(),
});

export const updateProfileRequestSchema = z.object({
  actualName: z.string().max(128).trim().optional(),
  bio: z.string().max(256).optional(),
  profileImage: z
    .object({
      url: z.string().url(),
    })
    .optional()
    .nullable(),
});

export const userListResponseSchema = z.object({
  users: z.array(userSummarySchema),
});

export type UserSummary = z.infer<typeof userSummarySchema>;
export type UpdateProfileRequest = z.infer<typeof updateProfileRequestSchema>;
