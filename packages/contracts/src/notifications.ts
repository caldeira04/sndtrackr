import { z } from "zod";

import { notificationTypeSchema } from "./common";

export const notificationSchema = z.object({
  id: z.number().int(),
  type: notificationTypeSchema,
  userId: z.string(),
  fromUserId: z.string(),
  seen: z.boolean(),
  message: z.string(),
  createdAt: z.string(),
});

export const notificationsResponseSchema = z.object({
  notifications: z.array(notificationSchema),
});

export const markNotificationSeenRequestSchema = z.object({
  notificationId: z.number().int(),
});
