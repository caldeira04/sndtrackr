import { Elysia, t } from "elysia";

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

export const healthRoutes = new Elysia({ prefix: "/health" })
  .get(
    "/live",
    (context) => ({
      success: true,
      data: {
        status: "ok",
        service: "sndtrackr-api",
      },
      meta: {
        requestId: resolveRequestId(context),
        timestamp: new Date().toISOString(),
      },
    }),
    {
      response: {
        200: t.Object({
          success: t.Literal(true),
          data: t.Object({
            status: t.Literal("ok"),
            service: t.String(),
          }),
          meta: t.Object({
            requestId: t.String(),
            timestamp: t.String(),
          }),
        }),
      },
    },
  )
  .get("/ready", (context) => ({
    success: true,
    data: {
      status: "ready",
      checks: {
        db: "pending",
        migrations: "pending",
      },
    },
    meta: {
      requestId: resolveRequestId(context),
      timestamp: new Date().toISOString(),
    },
  }));
