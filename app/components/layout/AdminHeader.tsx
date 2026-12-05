
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Bars3Icon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/templates": "Templates",
  "/admin/layouts": "Layouts",
  "/admin/settings": "Settings",
};

export default function AdminHeader({
  sidebarOpen,
  setSidebarOpen,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const pageTitle =
    pageTitles[pathname] ||
    Object.keys(pageTitles)
      .filter((path) => path !== "/admin" && pathname.startsWith(path))
      .sort((a, b) => b.length - a.length)
      .map((path) => pageTitles[path])[0] ||
    "Admin Panel";

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      setError("");

      const res = await fetch("/api/admin/logout", {
        method: "POST",
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Logout failed.");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout error:", err);
      setError(
        err instanceof Error ? err.message : "Unable to logout."
      );
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {pageTitle}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome to your admin workspace
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            AD
          </div>

          <div className="hidden md:block">
            <p className="text-sm font-semibold text-slate-800">
              Administrator
            </p>
            <p className="text-xs text-slate-500">
              Super Admin
            </p>
          </div>
        </div>

        <div className="h-9 w-px bg-slate-200" />

        <div className="flex flex-col items-end">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            <span>{loggingOut ? "Logging out..." : "Logout"}</span>
          </button>

          {error && (
            <p className="absolute right-4 top-16 mt-1 text-xs text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
