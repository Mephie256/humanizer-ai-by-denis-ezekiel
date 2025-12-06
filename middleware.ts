import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if user is trying to access auth page
  if (pathname.startsWith("/auth")) {
    // Check for various possible session cookies that Better Auth might use
    const possibleSessionCookies = [
      "better-auth.session_token",
      "better-auth.session",
      "session_token",
      "session",
      "auth_token",
      "auth-token",
    ];

    // Check if any session cookie exists
    const hasSession = possibleSessionCookies.some((cookieName) =>
      request.cookies.get(cookieName)
    );

    // If user is logged in (has any session token), redirect to home
    if (hasSession) {
      console.log("User is logged in, redirecting from /auth to /");
      const response = NextResponse.redirect(new URL("/", request.url));

      // Add cache headers to prevent caching of redirects
      response.headers.set(
        "Cache-Control",
        "no-cache, no-store, must-revalidate"
      );
      response.headers.set("Pragma", "no-cache");
      response.headers.set("Expires", "0");

      return response;
    }
  }

  // For all other routes, continue normally
  return NextResponse.next();
}

export const config = {
  // Match auth routes and any nested paths
  matcher: ["/auth/:path*", "/auth"],
};
