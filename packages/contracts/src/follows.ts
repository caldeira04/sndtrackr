import { z } from "zod";

export const followUserRequestSchema = z.object({
  targetUserId: z.string(),
});

export const followStatusSchema = z.object({
  followerId: z.string(),
  followingId: z.string(),
  isFollowing: z.boolean(),
});

export type FollowUserRequest = z.infer<typeof followUserRequestSchema>;
