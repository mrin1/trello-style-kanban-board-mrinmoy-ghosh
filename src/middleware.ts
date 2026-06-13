import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const isProtectedRoute = path.startsWith("/dashboard");
  const isPublicAuthRoute =
    path === "/" ||
    path === "/register" ||
    path === "/forgot-password" ||
    path === "/reset-password";

  const hasAuthCookie = request.cookies.has("crossx-auth-token");

  if (isProtectedRoute && !hasAuthCookie) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isPublicAuthRoute && hasAuthCookie) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
