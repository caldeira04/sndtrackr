import { cookie } from "@elysiajs/cookie";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { Elysia } from "elysia";
import { access, readFile } from "node:fs/promises";

import { loadEnv } from "@sndtrackr/config";

import { authPlugin } from "./middleware/auth";
import { errorMapPlugin } from "./middleware/error-map";
import { requestIdPlugin } from "./middleware/request-id";
import { authRoutes } from "./modules/auth";
import { healthRoutes } from "./modules/health";

const env = loadEnv();

const webDistPath = new URL("../../web/dist/index.html", import.meta.url);
const isDev = env.NODE_ENV === "development";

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

const app = new Elysia()
  .use(cors({ origin: env.APP_ORIGIN, credentials: true }))
  .use(cookie())
  .use(requestIdPlugin)
  .use(errorMapPlugin)
  .use(authPlugin({ sessionSecret: env.SESSION_SECRET }))
  .use(
    swagger({
      path: "/api/docs",
      documentation: {
        info: {
          title: "sndtrackr API",
          version: "0.1.0",
        },
      },
    }),
  )
  .use(healthRoutes)
  .use(authRoutes)
  .get("/api", (context) => ({
    success: true,
    data: {
      service: "sndtrackr-api",
      status: "ok",
    },
    meta: {
      requestId: resolveRequestId(context),
      timestamp: new Date().toISOString(),
    },
  }))
  .all("/*", async ({ path, set }) => {
    if (path.startsWith("/api")) {
      set.status = 404;
      return {
        success: false,
        error: {
          code: "NOT_FOUND",
          message: "API route not found",
        },
        meta: {
          requestId: "not-found",
          timestamp: new Date().toISOString(),
        },
      };
    }

    if (isDev) {
      return Response.redirect(`${env.APP_ORIGIN}${path === "/" ? "" : path}`, 302);
    }

    try {
      await access(webDistPath);
      const html = await readFile(webDistPath, "utf8");
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    } catch {
      return new Response(
        "<!doctype html><html><body><h1>sndtrackr web artifact not found</h1><p>Run bun run --cwd apps/web build before starting the API.</p></body></html>",
        {
          headers: {
            "content-type": "text/html; charset=utf-8",
          },
        },
      );
    }
  });

app.listen(3001);

console.log("sndtrackr API listening on http://localhost:3001");
