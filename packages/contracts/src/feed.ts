import { z } from "zod";

import { reviewSchema } from "./reviews";

export const feedQuerySchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const feedResponseSchema = z.object({
  items: z.array(reviewSchema),
  nextCursor: z.string().nullable(),
});

export type FeedQuery = z.infer<typeof feedQuerySchema>;
