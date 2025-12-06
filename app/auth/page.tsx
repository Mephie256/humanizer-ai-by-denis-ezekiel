"use client";

import { useState } from "react";
import { Loader } from "lucide-react";
import Link from "next/link";
import Icon from "@/app/components/Icon";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { useAuthRedirect } from "@/lib/hooks/useAuthRedirect";

/**
 * Authentication page component with Google OAuth integration
 * Features glassmorphism design matching the main app UI
 */

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { isPending, shouldRedirect } = useAuthRedirect("/");

  // Show loading while checking session or redirecting
  if (isPending || shouldRedirect) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader size={20} className="animate-spin" />
          <span>
            {isPending ? "Checking authentication..." : "Redirecting..."}
          </span>
        </div>
      </div>
    );
  }

  /**
   * Handle Google authentication with Better Auth
   */
  const handleGoogleAuth = async () => {
    setIsLoading(true);

    try {
      console.log("Initiating Google authentication...");

      // Use Better Auth for Google OAuth
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/", // Redirect to home page after successful login
      });

      if (result.data) {
        console.log("Authentication successful:", result.data);
        // Redirect will happen automatically via callbackURL
      } else if (result.error) {
        console.error("Authentication failed:", result.error);
        alert("Authentication failed. Please try again.");
      }
    } catch (error) {
      console.error("Authentication error:", error);
      alert("An error occurred during authentication. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center overflow-hidden relative">
      {/* Background Decorative Elements - Same as HeroSection */}

      {/* Top-left gradient blur */}
      <div
        className="fixed top-0 left-0 -translate-x-[54%] -translate-y-[70%] w-2/5 rounded-full aspect-square bg-blue-600/70
        backdrop-filter blur-3xl opacity-50 z-0"
      />

      {/* Bottom-right gradient blur */}
      <div
        className="fixed bottom-0 right-0 translate-x-[54%] translate-y-[70%] w-2/5 rounded-full aspect-square bg-purple-600/70
        backdrop-filter blur-3xl opacity-50 z-0"
      />

      {/* Top-right gradient circles */}
      <div
        className="fixed min-w-[300px] w-[48%] md:w-2/5 aspect-square rounded-full bg-gradient-to-r from-blue-400/5 right-0
        -translate-y-[40%] translate-x-[40%] top-0 z-0"
      >
        <div className="inset-[10%] rounded-full bg-gradient-to-l from-blue-400/20">
          <div className="absolute inset-[20%] rounded-full bg-gradient-to-l from-blue-400/30" />
        </div>
      </div>

      {/* Bottom-left gradient circles */}
      <div
        className="fixed min-w-[300px] w-[48%] md:w-2/5 aspect-square rounded-full bg-gradient-to-l from-purple-400/5 left-0
        translate-y-[40%] -translate-x-[40%] bottom-0 z-0"
      >
        <div className="inset-[10%] rounded-full bg-gradient-to-r from-purple-400/40">
          <div className="absolute inset-[20%] rounded-full bg-gradient-to-r from-purple-400/50" />
        </div>
      </div>

      {/* Main Auth Card */}
      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        {/* Back to Home Link */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-lora text-sm"
          >
            <Icon name="arrow-right" size="sm" className="rotate-180" />
            Back to Home
          </Link>
        </div>

        {/* Auth Card */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg p-8">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Image src={"/logo.svg"} alt="logo" width={100} height={40} />
              </div>

              <h1 className="text-2xl md:text-2xl font-bold text-gray-900 font-lora">
                Welcome Hommie!
              </h1>

              <p className="text-gray-600 font-lora">
                Sign in to your account to continue humanizing your AI-generated
                text
              </p>
            </div>

            {/* Google Auth Button */}
            <div className="space-y-4">
              <button
                onClick={handleGoogleAuth}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.02] shadow-sm hover:shadow-md font-inter disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      className="shrink-0"
                    >
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Continue with Google
                  </>
                )}
              </button>

              {/* Privacy Notice */}
              <div className="text-center">
                <p className="text-xs text-gray-500 font-lora leading-relaxed">
                  By signing in, you agree to our{" "}
                  <Link
                    href="/terms"
                    className="text-blue-600 hover:text-blue-700 underline"
                    style={{ color: "#155eef" }}
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-blue-600 hover:text-blue-700 underline"
                    style={{ color: "#155eef" }}
                  >
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-lora">
            New to our platform?{" "}
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 underline font-medium"
              style={{ color: "#155eef" }}
            >
              Try it for free first
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
