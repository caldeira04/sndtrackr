import { Elysia, t } from "elysia";

import {
  apiErrorEnvelopeSchema,
  authSessionSchema,
  loginRequestSchema,
} from "@sndtrackr/contracts";

const resolveRequestId = (context: unknown) => {
  if (
    typeof context === "object" &&
    context !== null &&
    "requestId" in context &&
    typeof (context as { requestId?: unknown }).requestId === "string"
  ) {
    return (context as { requestId: string }).requestId;
  }

  return "unknown";
};

export const authRoutes = new Elysia({ prefix: "/api/auth" }).post(
  "/login",
  ({ body, set, ...context }) => {
    set.status = 501;

    return {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: `Not implemented yet for user ${body.username}`,
      },
      meta: {
        requestId: resolveRequestId(context),
        timestamp: new Date().toISOString(),
      },
    };
  },
  {
    body: t.Object({
      username: t.String({ minLength: 3, maxLength: 32 }),
      password: t.String({ minLength: 8 }),
    }),
    response: {
      200: t.Object({
        success: t.Literal(true),
        data: t.Object({
          userId: t.String(),
          username: t.String(),
          role: t.Union([t.Literal("user"), t.Literal("admin")]),
          expiresAt: t.String(),
        }),
        meta: t.Object({
          requestId: t.String(),
          timestamp: t.String(),
        }),
      }),
      400: t.Object({
        success: t.Literal(false),
        error: t.Object({
          code: t.String(),
          message: t.String(),
        }),
        meta: t.Object({
          requestId: t.String(),
          timestamp: t.String(),
        }),
      }),
    },
    detail: {
      tags: ["Auth"],
      summary: "Login route placeholder",
      description:
        "Initial migration route. Uses shared contract validators and returns a structured envelope.",
    },
  },
);

export const authContractSchemas = {
  loginRequestSchema,
  authSessionSchema,
  apiErrorEnvelopeSchema,
};
