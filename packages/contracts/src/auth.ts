import { z } from "zod";

import { roleSchema } from "./common";

export const registerRequestSchema = z.object({
  username: z.string().min(3).max(32).trim(),
  actualName: z.string().max(128).trim().optional(),
  email: z.string().email().trim(),
  password: z
    .string()
    .min(8)
    .regex(/[a-zA-Z]/)
    .regex(/[0-9]/)
    .regex(/[^a-zA-Z0-9]/),
  profileImage: z
    .object({
      url: z.string().url(),
    })
    .optional()
    .nullable(),
});

export const loginRequestSchema = z.object({
  username: z.string().min(3).max(32).trim(),
  password: z.string().min(8),
});

export const passwordResetRequestSchema = z.object({
  username: z.string().min(3).max(32).trim(),
  email: z.string().email().trim(),
});

export const resetPasswordRequestSchema = z
  .object({
    password: z
      .string()
      .min(8)
      .regex(/[a-zA-Z]/)
      .regex(/[0-9]/)
      .regex(/[^a-zA-Z0-9]/),
    verifyPassword: z.string(),
    token: z.string().min(1),
  })
  .refine((data) => data.password === data.verifyPassword, {
    message: "Passwords must match",
    path: ["verifyPassword"],
  });

export const authSessionSchema = z.object({
  userId: z.string(),
  username: z.string(),
  role: roleSchema,
  expiresAt: z.string(),
});

export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type PasswordResetRequest = z.infer<typeof passwordResetRequestSchema>;
export type ResetPasswordRequest = z.infer<typeof resetPasswordRequestSchema>;
export type AuthSession = z.infer<typeof authSessionSchema>;
