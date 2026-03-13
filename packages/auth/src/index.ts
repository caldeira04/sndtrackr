import { SignJWT, jwtVerify } from "jose";

import type { AuthSession } from "@sndtrackr/contracts";

const encoder = new TextEncoder();

const resolveSecret = (secret: string) => encoder.encode(secret);

export const signSession = async (
  payload: Omit<AuthSession, "expiresAt">,
  secret: string,
  expiresIn = "7d",
): Promise<string> => {
  const token = await new SignJWT({
    ...payload,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(resolveSecret(secret));

  return token;
};

export const verifySession = async (
  token: string,
  secret: string,
): Promise<AuthSession | null> => {
  try {
    const { payload } = await jwtVerify(token, resolveSecret(secret), {
      algorithms: ["HS256"],
    });

    return {
      userId: String(payload.userId),
      username: String(payload.username),
      role: payload.role === "admin" ? "admin" : "user",
      expiresAt: String(payload.expiresAt),
    };
  } catch {
    return null;
  }
};
