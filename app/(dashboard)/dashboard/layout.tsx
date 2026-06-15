"use client";

import Link from "next/link";
import React, { useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Templates", path: "/dashboard/templates" },
    { name: "My Business", path: "/dashboard/business" },
    { name: "Downloads", path: "/dashboard/downloads" },
    { name: "Settings", path: "/dashboard/settings" },
  ];

  return (
    <div className="flex h-screen bg-[#0B0F1A] text-white">

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed z-50 top-0 left-0 h-full w-64 bg-[#0B0F1A] border-r border-white/10
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:block
        `}
      >
        <div className="p-4">
          <h2 className="text-xl font-bold mb-8 tracking-wide">
            Ebrandix
          </h2>

          <nav className="space-y-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="block px-3 py-2 rounded-lg hover:bg-white/5"
                onClick={() => setOpen(false)} // mobile sidebar close
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col w-full">

        {/* HEADER */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-4 md:px-6">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-3">

            {/* HAMBURGER (MOBILE ONLY) */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5"
            >
              ☰
            </button>

            <p className="text-sm text-white/70 hidden sm:block">
              Ready to create something today?
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 md:gap-4">

            <button className="px-3 md:px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-xs md:text-sm font-medium">
              Browse Templates
            </button>

            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-purple-500 flex items-center justify-center font-semibold">
              E
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>

      </div>
    </div>
  );
}