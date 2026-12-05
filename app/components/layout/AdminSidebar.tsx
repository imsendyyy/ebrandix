
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  Cog6ToothIcon,
  XMarkIcon,
  SparklesIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const navigation = [
  { name: "Dashboard", href: "/admin", icon: HomeIcon },
  { name: "Templates", href: "/admin/templates", icon: RectangleStackIcon },
  { name: "Layouts", href: "/admin/layouts", icon: Squares2X2Icon },
  { name: "Businesses", href: "/admin/businesses", icon: BuildingStorefrontIcon },
  { name: "Settings", href: "/admin/settings", icon: Cog6ToothIcon },
];

export default function AdminSidebar({
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
      bg-slate-950 text-white shadow-2xl
      transition-transform duration-300 ease-in-out
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none`}
    >
      {/* Brand */}
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <Link
          href="/admin"
          className="flex items-center gap-3"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500">
            <SparklesIcon className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide">
              Ebrandix
            </h1>
            <p className="text-xs text-slate-400">
              Admin Console
            </p>
          </div>
        </Link>

        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="px-4 pt-7">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all
                  ${
                    isActive
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    isActive
                      ? "text-white"
                      : "text-slate-500 group-hover:text-white"
                  }`}
                />

                {item.name}

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="mt-auto border-t border-white/10 p-5">
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-sm font-semibold text-white">
            Ebrandix Admin
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Manage your templates, layouts and platform activity.
          </p>
        </div>

        <p className="mt-5 text-center text-xs text-slate-600">
          Ebrandix © 2026
        </p>
      </div>
    </aside>
  );
}
