import { z } from "zod";

export const createReviewRequestSchema = z.object({
  albumId: z.string().min(1),
  albumName: z.string().min(1),
  artistName: z.string().min(1),
  albumImage: z.string().url(),
  albumLink: z.string().url(),
  year: z.number().int(),
  rating: z.number().int().min(1).max(10),
  reviewText: z.string().max(256).optional(),
});

export const reviewSchema = createReviewRequestSchema.extend({
  id: z.number().int(),
  userId: z.string(),
  createdAt: z.string(),
});

export const reviewListResponseSchema = z.object({
  reviews: z.array(reviewSchema),
});

export type CreateReviewRequest = z.infer<typeof createReviewRequestSchema>;
export type Review = z.infer<typeof reviewSchema>;
