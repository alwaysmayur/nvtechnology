import { NextResponse, type NextRequest } from "next/server";
import { DOCS_SESSION_COOKIE, verifyDocsSessionToken } from "@/lib/docs-session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/docs/assets/")) {
    return NextResponse.next();
  }

  const token = request.cookies.get(DOCS_SESSION_COOKIE)?.value;
  const session = await verifyDocsSessionToken(token);

  if (pathname === "/docs/login") {
    if (session) {
      return NextResponse.redirect(new URL("/docs", request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL("/docs/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/docs/:path*"],
};
