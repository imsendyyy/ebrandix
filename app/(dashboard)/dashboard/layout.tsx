
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  HomeIcon,
  Squares2X2Icon,
  BuildingStorefrontIcon,
  ArrowDownTrayIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
  SparklesIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: HomeIcon,
  },
  {
    name: "Templates",
    path: "/dashboard/templates",
    icon: Squares2X2Icon,
  },
  {
    name: "My Business",
    path: "/dashboard/business",
    icon: BuildingStorefrontIcon,
  },
  {
    name: "Downloads",
    path: "/dashboard/downloads",
    icon: ArrowDownTrayIcon,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === path;
    }

    return pathname === path || pathname.startsWith(path + "/");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col
          border-r border-slate-200 bg-white
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* BRAND */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <SparklesIcon className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Ebrandix
              </h2>
              <p className="text-[10px] font-medium tracking-wider text-slate-400">
                BUSINESS DESIGN STUDIO
              </p>
            </div>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close menu"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`
                    group flex items-center justify-between rounded-xl
                    px-3 py-3 text-sm font-medium transition-all
                    ${
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-5 w-5 ${
                        active
                          ? "text-indigo-600"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    />
                    {item.name}
                  </div>

                  {active && (
                    <ChevronRightIcon className="h-4 w-4 text-indigo-500" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* SIDEBAR FOOTER */}
        <div className="border-t border-slate-100 p-5">
          <div className="rounded-xl bg-indigo-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-indigo-700">
              <SparklesIcon className="h-5 w-5" />
              <span className="text-sm font-semibold">
                Create something great
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-600">
              Make your business stand out with beautiful social media designs.
            </p>

            <Link
              href="/dashboard/templates"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex text-xs font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Explore templates →
            </Link>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex min-h-screen flex-col md:pl-64">

        {/* HEADER */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
              aria-label="Open menu"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>

            <div>
              <p className="text-sm font-medium text-slate-800">
                Welcome to Ebrandix
              </p>
              <p className="hidden text-xs text-slate-400 sm:block">
                Ready to create something today?
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/templates"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:text-sm"
            >
              <SparklesIcon className="h-4 w-4" />
              <span>Browse Templates</span>
            </Link>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 ring-2 ring-white">
              E
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
