
"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setMobileMenuOpen(false);
      router.push("/auth");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const closeMenu = () => setMobileMenuOpen(false);

  const links = [
    { label: "Designs", href: "#designs" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Businesses", href: "#businesses" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">

        <div className="bg-white/95 backdrop-blur-md border border-gray-200/80 rounded-2xl px-5 sm:px-7 py-3 shadow-sm">

          <div className="flex items-center justify-between">

            {/* LOGO */}
            <button
              onClick={() => router.push("/")}
              className="relative w-40 sm:w-44 h-12"
            >
              <Image
                src="/Ebrandix-logo-light.png"
                alt="Ebrandix"
                fill
                priority
                className="object-contain object-left"
              />
            </button>

            {/* DESKTOP LINKS */}
            <div className="hidden md:flex items-center gap-9">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-purple-700 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* DESKTOP ACTIONS */}
            <div className="hidden md:flex items-center gap-3">

              {loading ? (
                <div className="w-24 h-9 rounded-lg bg-gray-100 animate-pulse" />
              ) : user ? (
                <>
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
                  >
                    Dashboard
                  </button>

                  <button
                    onClick={handleLogout}
                    className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => router.push("/auth")}
                    className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-purple-700 transition-colors"
                  >
                    Sign In
                  </button>

                  <button
                    onClick={() => router.push("/auth")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6525D9] text-white text-sm font-semibold hover:bg-[#5020B5] transition-colors"
                  >
                    Get Started
                    <ArrowUpRight size={17} />
                  </button>
                </>
              )}

            </div>

            {/* MOBILE TOGGLE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-800"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>

          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="p-5 flex flex-col gap-2">

                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="px-3 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="h-px bg-gray-100 my-2" />

                {user ? (
                  <>
                    <button
                      onClick={() => {
                        router.push("/dashboard");
                        closeMenu();
                      }}
                      className="px-3 py-3 text-left text-sm font-semibold text-gray-700"
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={handleLogout}
                      className="px-3 py-3 text-left text-sm font-semibold text-red-600"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        router.push("/auth");
                        closeMenu();
                      }}
                      className="px-3 py-3 text-left text-sm font-semibold text-gray-700"
                    >
                      Sign In
                    </button>

                    <button
                      onClick={() => {
                        router.push("/auth");
                        closeMenu();
                      }}
                      className="px-5 py-3 rounded-xl bg-[#6525D9] text-white text-sm font-semibold"
                    >
                      Get Started
                    </button>
                  </>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
}
