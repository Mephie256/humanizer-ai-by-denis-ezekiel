"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/app/components/Icon";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

/**
 * Navigation bar component for the AI Text Humanizer app
 * Provides responsive navigation with mobile hamburger menu
 */

const Navbar = () => {
  // State to control mobile menu visibility
  const [openNavbar, setOpenNavbar] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [isSessionLoading, setIsSessionLoading] = useState(true);

  // Initialize router for programmatic navigation
  const router = useRouter();

  /**
   * Check authentication session on component mount
   */
  useEffect(() => {
    const checkSession = async () => {
      try {
        const sessionData = await authClient.getSession();
        setSession(sessionData.data);
      } catch (error) {
        console.error("Session check error:", error);
        setSession(null);
      } finally {
        setIsSessionLoading(false);
      }
    };

    checkSession();
  }, []);

  /**
   * Handle Sign Out
   */
  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setSession(null);
            window.location.reload();
          },
        },
      });
    } catch (error) {
      console.error("Sign-out error:", error);
    }
  };

  /**
   * Toggle mobile navigation menu
   */
  const toggleNavbar = () => {
    setOpenNavbar((prevState) => !prevState);
  };

  /**
   * Handle navigation to a specific route
   */
  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <header className="fixed top-4 inset-x-4 z-50 h-16 flex items-center">
      <div className="mx-auto lg:max-w-7xl w-full px-6 sm:px-8 md:px-10 lg:px-6 h-full items-center bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg">
        <nav className="flex justify-between items-center h-full">
          {/* Logo and Brand */}
          <div className="flex min-w-max items-center">
            <Link
              href="/"
              className="flex items-center gap-x-4 text-2xl font-semibold text-gray-700"
            >
              <div className="flex items-center -space-x-3 font-semibold">
                <Image src={"/logo.svg"} alt="Logo" width={100} height={30} />
              </div>
            </Link>
          </div>

          {/* Navigation Menu */}
          <div
            className={`
            flex flex-col space-y-10 inset-0 fixed top-0 h-[100dvh] bg-white/95 backdrop-blur-lg lg:!bg-transparent lg:backdrop-blur-none py-20 px-5 sm:px-10 md:px-14
            transition-all ease-linear duration-300 lg:flex-row lg:flex-1 lg:py-0 lg:px-0 lg:space-y-0 lg:gap-x-10 lg:relative lg:top-0 lg:h-full lg:items-center lg:justify-between lg:w-max
            ${
              openNavbar
                ? "visible opacity-100 translate-y-0"
                : "-translate-y-9 opacity-0 invisible lg:translate-y-0 lg:visible lg:opacity-100"
            }
          `}
          >
            <ul className="flex flex-col gap-y-5 text-gray-700 lg:items-center lg:flex-row lg:gap-x-5 lg:h-full lg:justify-center lg:flex-1 font-lora">
              <li>
                <Link
                  href="#features"
                  className="transition ease-linear hover:text-gray-900"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="transition ease-linear hover:text-gray-900"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="transition ease-linear hover:text-gray-900"
                >
                  About
                </Link>
              </li>
            </ul>

            {/* Authentication Section */}
            <div className="w-full flex gap-3 sm:w-max lg:min-w-max lg:items-center">
              {isSessionLoading ? (
                // Loading state - prevents hydration mismatch
                <div className="flex gap-3">
                  <div className="h-10 w-20 bg-gray-200 animate-pulse rounded-full" />
                  <div className="h-10 w-28 bg-gray-200 animate-pulse rounded-full" />
                </div>
              ) : session?.user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {session.user.image && (
                      <img
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        className="w-8 h-8 rounded-full border border-gray-300"
                      />
                    )}
                    <span className="text-sm font-medium text-gray-700 hidden sm:block">
                      {session.user.name}
                    </span>
                  </div>
                  <Button
                    onClick={handleSignOut}
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors rounded-full text-sm"
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <Link href="/auth">
                    <Button
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors rounded-full"
                    >
                      Login
                    </Button>
                  </Link>
                  <Button
                    onClick={() => handleNavigation("/auth")}
                    style={{ backgroundColor: "#155eef" }}
                    className="text-white hover:opacity-90 transition-opacity rounded-full"
                  >
                    Try for Free
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center justify-end relative z-60 lg:hidden">
            <button
              onClick={toggleNavbar}
              className="p-3 rounded-full bg-blue-600/90 backdrop-blur-sm border border-blue-500/20 shadow-lg outline-none w-12 aspect-square flex flex-col relative justify-center items-center hover:bg-blue-700/90 transition-all duration-200"
              aria-label="Toggle mobile menu"
            >
              <span className="sr-only">Toggle navbar</span>

              {/* Hamburger Icon Lines */}
              <span
                className={`
                w-6 h-0.5 rounded-full bg-gray-300 transition-transform duration-300 ease-linear
                ${openNavbar ? "translate-y-1.5 rotate-[40deg]" : ""}
              `}
              />
              <span
                className={`
                w-6 origin-center mt-1 h-0.5 rounded-full bg-gray-300 transition-all duration-300 ease-linear
                ${openNavbar ? "scale-x-0 opacity-0" : ""}
              `}
              />
              <span
                className={`
                w-6 mt-1 h-0.5 rounded-full bg-gray-300 transition-all duration-300 ease-linear
                ${openNavbar ? "-translate-y-1.5 -rotate-[40deg]" : ""}
              `}
              />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
