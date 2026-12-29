"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticateDocsAdmin } from "@/lib/docs-auth";
import {
  DOCS_SESSION_COOKIE,
  DOCS_SESSION_TTL_SECONDS,
  signDocsSessionToken,
} from "@/lib/docs-session";

export type DocsLoginState = {
  error?: string;
};

function sanitizeRedirect(nextPath: string | null | undefined): string {
  if (!nextPath || !nextPath.startsWith("/docs") || nextPath.startsWith("/docs/login")) {
    return "/docs";
  }
  return nextPath;
}

export async function loginDocsAdmin(
  _prevState: DocsLoginState,
  formData: FormData
): Promise<DocsLoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = sanitizeRedirect(String(formData.get("next") ?? ""));

  if (!email || !password) {
    return { error: "Please enter both email and password." };
  }

  let admin: Awaited<ReturnType<typeof authenticateDocsAdmin>> = null;
  try {
    admin = await authenticateDocsAdmin(email, password);
  } catch (err) {
    console.error("[docs-auth] Login error:", err);
    return { error: "Database or auth configuration error. Check MONGODB_URI and DOCS_AUTH_SECRET." };
  }

  if (!admin) {
    return { error: "Invalid email or password." };
  }

  const token = await signDocsSessionToken({
    sub: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(DOCS_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DOCS_SESSION_TTL_SECONDS,
  });

  redirect(nextPath);
}

export async function logoutDocsAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(DOCS_SESSION_COOKIE);
  redirect("/docs/login");
}
