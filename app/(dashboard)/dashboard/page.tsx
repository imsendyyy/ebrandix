
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface RecentPost {
  _id: string;
  imageUrl: string;
  createdAt: string;
  templateId?: {
    _id: string;
    name: string;
    category: string;
  } | null;
}

interface BusinessData {
  _id: string;
  businessName: string;
  logo: string;
  category: string;
}

interface DashboardData {
  success: boolean;
  stats: {
    totalPosts: number;
    monthlyPosts: number;
  };
  recentPosts: RecentPost[];
  business: BusinessData | null;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/dashboard", {
        cache: "no-store",
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Unable to load dashboard");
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

  useEffect(() => {
    fetchDashboard();
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-24 bg-gray-100 rounded-2xl" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-28 bg-gray-100 rounded-2xl" />
          ))}
        </div>

        <div className="h-72 bg-gray-100 rounded-2xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white border border-red-100 rounded-2xl p-8 text-center">
        <p className="text-gray-800 font-semibold">
          Unable to load your dashboard
        </p>
        <p className="text-sm text-gray-500 mt-2">{error}</p>

        <button
          onClick={fetchDashboard}
          className="mt-5 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div>
          <p className="text-sm text-indigo-600 font-medium mb-2">
            YOUR DESIGN WORKSPACE
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Welcome back! 👋
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Create beautiful posts for your business in just a few clicks.
          </p>
        </div>

        <Link
          href="/dashboard/templates"
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium text-sm transition"
        >
          Browse Templates
          <span>→</span>
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Posts Created</p>
            <span className="text-xl">🎨</span>
          </div>

          <p className="text-3xl font-bold text-gray-900 mt-3">
            {data.stats.totalPosts}
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Total posts created
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">This Month</p>
            <span className="text-xl">📅</span>
          </div>

          <p className="text-3xl font-bold text-gray-900 mt-3">
            {data.stats.monthlyPosts}
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Posts created this month
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Business Profile</p>
            <span className="text-xl">🏢</span>
          </div>

          <p className="text-xl font-bold text-gray-900 mt-3">
            {data.business ? "Active" : "Not added"}
          </p>

          <Link
            href="/dashboard/business"
            className="text-xs text-indigo-600 hover:underline mt-2 inline-block"
          >
            {data.business ? "Manage business →" : "Add your business →"}
          </Link>
        </div>

      </section>

      {/* Recent Posts */}
      <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6">

        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Posts
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Your latest created designs
            </p>
          </div>

          <Link
            href="/dashboard/downloads"
            className="text-sm text-indigo-600 font-medium hover:underline whitespace-nowrap"
          >
            View all →
          </Link>
        </div>

        {data.recentPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🎨</div>

            <h3 className="font-semibold text-gray-800">
              Your first design is waiting!
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Choose a template and create your first business post.
            </p>

            <Link
              href="/dashboard/templates"
              className="inline-block mt-5 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Explore Templates
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {data.recentPosts.map((post) => (
              <div key={post._id} className="group min-w-0">

                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-100">
                  <img
                    src={post.imageUrl}
                    alt={post.templateId?.name || "Generated post"}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {post.templateId?.name || "Untitled design"}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(post.createdAt)}
                  </p>

                  <a
                    href={post.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-block mt-2 text-xs font-medium text-indigo-600 hover:underline"
                  >
                    Download ↗
                  </a>
                </div>

              </div>
            ))}
          </div>
        )}

      </section>

      {/* Business Profile */}
      <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6">

        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Your Business
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Business details used in your posters
            </p>
          </div>

          <Link
            href="/dashboard/business"
            className="text-sm text-indigo-600 font-medium hover:underline"
          >
            Manage →
          </Link>
        </div>

        {data.business ? (
          <div className="flex items-center gap-4">
            <img
              src={data.business.logo}
              alt={data.business.businessName}
              className="w-16 h-16 rounded-xl object-contain border border-gray-100 p-1"
            />

            <div>
              <h3 className="font-semibold text-gray-900">
                {data.business.businessName}
              </h3>

              <p className="text-sm text-gray-500 mt-1 capitalize">
                {data.business.category.replaceAll("-", " ")}
              </p>

              <p className="text-xs text-green-600 mt-2">
                ✓ Your business details are ready for poster generation
              </p>
            </div>
          </div>
        ) : (
          <div className="py-4">
            <p className="text-sm text-gray-600">
              Add your business details once and use them automatically
              in your generated posters.
            </p>

            <Link
              href="/dashboard/business"
              className="inline-block mt-4 text-sm font-medium text-indigo-600 hover:underline"
            >
              Add Business Details →
            </Link>
          </div>
        )}

      </section>

    </div>
  );
}
