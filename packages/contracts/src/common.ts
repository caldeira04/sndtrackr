import { z } from "zod";

export const roleSchema = z.enum(["user", "admin"]);

export const notificationTypeSchema = z.enum([
  "follow",
  "post",
  "comment",
  "like",
]);

export const apiErrorCodeSchema = z.enum([
  "VALIDATION_ERROR",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "RATE_LIMITED",
  "INTERNAL_ERROR",
]);

export const apiMetaSchema = z.object({
  requestId: z.string(),
  timestamp: z.string(),
});

export type Role = z.infer<typeof roleSchema>;
export type NotificationType = z.infer<typeof notificationTypeSchema>;
export type ApiErrorCode = z.infer<typeof apiErrorCodeSchema>;
