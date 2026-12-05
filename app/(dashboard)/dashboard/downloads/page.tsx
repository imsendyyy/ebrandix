
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

interface Post {
  _id: string;
  imageUrl: string;
  createdAt: string;
  templateId?: {
    _id: string;
    name: string;
    category: string;
  } | null;
}

interface DownloadsResponse {
  success: boolean;
  posts: Post[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    limit: number;
  };
}

export default function DownloadsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const fetchPosts = useCallback(async (pageNumber: number) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`/api/downloads?page=${pageNumber}`, {
        cache: "no-store",
      });

      const result: DownloadsResponse = await res.json();

      if (!res.ok || !result.success) {
        throw new Error("Unable to load your downloads");
      }

      setPosts(result.posts);
      setPage(result.pagination.currentPage);
      setTotalPages(result.pagination.totalPages);
      setTotalPosts(result.pagination.totalPosts);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  // Categories available on the currently loaded page
  const categories = useMemo(() => {
    const values = posts
      .map((post) => post.templateId?.category)
      .filter((value): value is string => Boolean(value));

    return ["All", ...Array.from(new Set(values))];
  }, [posts]);

  // Search and category filtering on the currently loaded page
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const name = post.templateId?.name || "Untitled design";
      const postCategory = post.templateId?.category || "";

      const matchesSearch = name
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        category === "All" || postCategory === category;

      return matchesSearch && matchesCategory;
    });
  }, [posts, search, category]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const downloadPost = (post: Post) => {
    // Cloudinary images may open in a new tab if the browser
    // does not allow cross-origin downloads.
    const link = document.createElement("a");
    link.href = post.imageUrl;
    link.download = `ebrandix-${post._id}.png`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              My Downloads
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              All your created posters in one place. View and download them
              whenever you need.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3">
            <p className="text-xs text-gray-500">Total posts created</p>
            <p className="text-2xl font-bold text-gray-900">
              {totalPosts}
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-4">

        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            ⌕
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posters on this page..."
            className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-gray-500 mr-1">
            Category:
          </span>

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                category === item
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400">
          Search and category filters apply to the currently loaded page.
        </p>
      </section>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className="animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-xl" />
              <div className="h-4 bg-gray-200 rounded mt-3 w-3/4" />
              <div className="h-3 bg-gray-100 rounded mt-2 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="bg-white border border-red-100 rounded-2xl p-8 text-center">
          <p className="font-semibold text-gray-800">
            Unable to load downloads
          </p>
          <p className="text-sm text-gray-500 mt-2">{error}</p>

          <button
            onClick={() => fetchPosts(page)}
            className="mt-5 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm"
          >
            Try again
          </button>
        </div>
      )}

      {/* Posts Grid */}
      {!loading && !error && (
        <>
          {filteredPosts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl py-16 px-5 text-center">
              <div className="text-5xl mb-4">
                {posts.length === 0 ? "🎨" : "🔍"}
              </div>

              <h2 className="text-lg font-semibold text-gray-900">
                {posts.length === 0
                  ? "No posts created yet"
                  : "No matching posters found"}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                {posts.length === 0
                  ? "Your generated posters will appear here."
                  : "Try another search or category."}
              </p>

              {posts.length === 0 && (
                <a
                  href="/dashboard/templates"
                  className="inline-block mt-5 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
                >
                  Explore Templates
                </a>
              )}

              {posts.length > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                  className="mt-5 text-sm text-indigo-600 font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredPosts.map((post) => (
                <article
                  key={post._id}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden group"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="block w-full aspect-square overflow-hidden bg-gray-100 text-left"
                    aria-label={`Preview ${post.templateId?.name || "poster"}`}
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.templateId?.name || "Generated poster"}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </button>

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {post.templateId?.name || "Untitled design"}
                    </h3>

                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="text-xs text-gray-500 truncate">
                        {post.templateId?.category || "General"}
                      </span>

                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {formatDate(post.createdAt)}
                      </span>
                    </div>

                    <button
                      onClick={() => downloadPost(post)}
                      className="w-full mt-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg py-2.5 text-sm font-semibold transition"
                    >
                      ↓ Download Again
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-200 rounded-xl p-4">

              <p className="text-sm text-gray-500">
                Page {page} of {totalPages} · {totalPosts} posts
              </p>

              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    fetchPosts(page - 1);
                  }}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                <button
                  disabled={page >= totalPages}
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    fetchPosts(page + 1);
                  }}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Poster Preview Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="min-w-0">
                <h2 className="font-semibold text-gray-900 truncate">
                  {selectedPost.templateId?.name || "Untitled design"}
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDate(selectedPost.createdAt)}
                </p>
              </div>

              <button
                onClick={() => setSelectedPost(null)}
                className="w-9 h-9 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedPost.imageUrl}
              alt={selectedPost.templateId?.name || "Poster preview"}
              className="w-full rounded-xl object-contain bg-gray-50"
            />

            <button
              onClick={() => downloadPost(selectedPost)}
              className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-semibold text-sm transition"
            >
              ↓ Download Poster
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
