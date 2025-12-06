"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Custom hook to redirect authenticated users away from auth pages
 * Uses cookie-based session detection for simplicity
 * @param redirectTo - The path to redirect to (default: '/')
 */
export function useAuthRedirect(redirectTo: string = "/") {
  const router = useRouter();
  const [isPending, setIsPending] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for session cookies client-side
    const checkAuth = () => {
      const possibleSessionCookies = [
        "better-auth.session_token",
        "better-auth.session",
        "session_token",
        "session",
        "auth_token",
        "auth-token",
      ];

      const hasSession = possibleSessionCookies.some((cookieName) => {
        return document.cookie.includes(cookieName);
      });

      setIsAuthenticated(hasSession);
      setIsPending(false);

      if (hasSession) {
        console.log("User is authenticated, redirecting to:", redirectTo);
        router.replace(redirectTo);
      }
    };

    // Small delay to ensure cookies are available
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [router, redirectTo]);

  return {
    isPending,
    isAuthenticated,
    shouldRedirect: !isPending && isAuthenticated,
  };
}

/**
 * Custom hook to protect routes that require authentication
 * @param redirectTo - The path to redirect to if not authenticated (default: '/auth')
 */
export function useRequireAuth(redirectTo: string = "/auth") {
  const router = useRouter();
  const [isPending, setIsPending] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const possibleSessionCookies = [
        "better-auth.session_token",
        "better-auth.session",
        "session_token",
        "session",
        "auth_token",
        "auth-token",
      ];

      const hasSession = possibleSessionCookies.some((cookieName) => {
        return document.cookie.includes(cookieName);
      });

      setIsAuthenticated(hasSession);
      setIsPending(false);

      if (!hasSession) {
        console.log("User is not authenticated, redirecting to:", redirectTo);
        router.replace(redirectTo);
      }
    };

    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, [router, redirectTo]);

  return {
    isPending,
    isAuthenticated,
    shouldRedirect: !isPending && !isAuthenticated,
  };
}
