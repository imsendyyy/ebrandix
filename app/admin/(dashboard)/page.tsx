
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout from "@/app/components/layout/AdminLayout";

interface DashboardData {
  success: boolean;
  stats: {
    totalUsers: number;
    totalTemplates: number;
    totalLayouts: number;
    totalGeneratedPosts: number;
  };
  recentUsers: {
    _id: string;
    name: string;
    email: string;
    isVerified: boolean;
    isSubscribed: boolean;
    createdAt: string;
  }[];
  recentPosts: {
    _id: string;
    userId: { name: string; email: string } | null;
    templateId: { name: string } | null;
    imageUrl: string;
    createdAt: string;
  }[];
  recentTemplates: {
    _id: string;
    name: string;
    category: string;
    backgroundUrl: string;
    isActive: boolean;
  }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch("/api/admin/dashboard", {
          cache: "no-store",
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.error || "Failed to load dashboard");
        }

        setData(result);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const stats = [
    {
      label: "Total Users",
      value: data?.stats.totalUsers,
      icon: "👥",
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Templates",
      value: data?.stats.totalTemplates,
      icon: "🎨",
      color: "bg-purple-100 text-purple-700",
    },
    {
      label: "Layouts",
      value: data?.stats.totalLayouts,
      icon: "📐",
      color: "bg-orange-100 text-orange-700",
    },
    {
      label: "Posts Generated",
      value: data?.stats.totalGeneratedPosts,
      icon: "🖼️",
      color: "bg-green-100 text-green-700",
    },
  ];

  return (
    <AdminLayout>
      <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8 space-y-7">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Dashboard Overview
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Welcome back! Here's what's happening with Ebrandix.
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/admin/templates"
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              + Create Template
            </Link>

            <Link
              href="/admin/layouts"
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              + Create Layout
            </Link>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-xl bg-white border p-8 text-center text-gray-500">
            Loading dashboard...
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-5">
            <p className="font-medium text-red-700">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 text-sm text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            {/* STATISTICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">
                      {item.label}
                    </p>
                    <div className={`rounded-lg p-3 ${item.color}`}>
                      <span className="text-xl">{item.icon}</span>
                    </div>
                  </div>

                  <h2 className="mt-4 text-3xl font-bold text-gray-900">
                    {item.value ?? 0}
                  </h2>
                </div>
              ))}
            </div>

            {/* RECENT USERS */}
            <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex items-center justify-between p-5 border-b">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    Recent Users
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Latest registered businesses
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3">Email</th>
                      <th className="px-5 py-3">Verification</th>
                      <th className="px-5 py-3">Subscription</th>
                      <th className="px-5 py-3">Joined</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {data.recentUsers.map((user) => (
                      <tr key={user._id} className="hover:bg-gray-50">
                        <td className="px-5 py-4 font-medium text-gray-900">
                          {user.name}
                        </td>
                        <td className="px-5 py-4 text-gray-500">
                          {user.email}
                        </td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-2.5 py-1 text-xs ${
                            user.isVerified
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {user.isVerified ? "Verified" : "Pending"}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-2.5 py-1 text-xs ${
                            user.isSubscribed
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}>
                            {user.isSubscribed ? "Subscribed" : "Free"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-gray-500 whitespace-nowrap">
                          {formatDate(user.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* RECENT POSTS */}
            <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="p-5 border-b">
                <h2 className="font-semibold text-gray-900">
                  Recently Generated Posts
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Latest posters created by businesses
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 p-5">
                {data.recentPosts.map((post) => (
                  <div key={post._id} className="space-y-2">
                    <img
                      src={post.imageUrl}
                      alt={post.templateId?.name || "Generated poster"}
                      className="w-full aspect-square rounded-lg object-cover border"
                    />
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {post.templateId?.name || "Unknown template"}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {post.userId?.name || "Unknown user"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                ))}
              </div>

              {data.recentPosts.length === 0 && (
                <p className="p-5 text-sm text-gray-500">
                  No generated posts yet.
                </p>
              )}
            </section>

            {/* RECENT TEMPLATES */}
            <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="p-5 border-b">
                <h2 className="font-semibold text-gray-900">
                  Recent Templates
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {data.recentTemplates.map((template) => (
                  <div
                    key={template._id}
                    className="flex items-center justify-between gap-3 p-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={template.backgroundUrl}
                        alt={template.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {template.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {template.category}
                        </p>
                      </div>
                    </div>

                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
                      template.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {template.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
