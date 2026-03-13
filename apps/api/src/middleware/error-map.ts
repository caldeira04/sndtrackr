import { Elysia } from "elysia";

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

export const errorMapPlugin = new Elysia({ name: "error-map" }).onError(
  (context) => {
    const requestId = resolveRequestId(context);
    const error = context.error;

    if (context.code === "VALIDATION") {
      context.set.status = 400;
      return {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request payload",
        },
        meta: {
          requestId,
          timestamp: new Date().toISOString(),
        },
      };
    }

    console.error("Unhandled API error", {
      requestId,
      code: context.code,
      error,
    });

    context.set.status = 500;
    return {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Unexpected server error",
      },
      meta: {
        requestId,
        timestamp: new Date().toISOString(),
      },
    };
  },
);
