import { SignJWT, jwtVerify } from "jose";

export const DOCS_SESSION_COOKIE = "nv_docs_session";
export const DOCS_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type DocsSessionPayload = {
  sub: string;
  email: string;
  name: string;
  role: "admin";
};

function getSessionSecret(): Uint8Array {
  const secret = process.env.DOCS_AUTH_SECRET;
  if (!secret) {
    throw new Error("DOCS_AUTH_SECRET is not set in environment variables.");
  }
  return new TextEncoder().encode(secret);
}

export async function signDocsSessionToken(payload: DocsSessionPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${DOCS_SESSION_TTL_SECONDS}s`)
    .sign(getSessionSecret());
}

export async function verifyDocsSessionToken(token: string | undefined): Promise<DocsSessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSessionSecret());
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      payload.role !== "admin"
    ) {
      return null;
    }
    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      role: "admin",
    };
  } catch {
    return null;
  }
}
