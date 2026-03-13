import { Elysia } from "elysia";

import { verifySession } from "@sndtrackr/auth";

type AuthPluginOptions = {
  sessionSecret: string;
  cookieName?: string;
};

export const authPlugin = ({
  sessionSecret,
  cookieName = "sndtrackr_session",
}: AuthPluginOptions) =>
  new Elysia({ name: "auth" }).derive(async ({ cookie }) => {
      const sessionCookie = cookie?.[cookieName];
      const rawToken = sessionCookie?.value;
      const token = typeof rawToken === "string" ? rawToken : undefined;
      const session = token ? await verifySession(token, sessionSecret) : null;

      return {
        session,
      };
    });
