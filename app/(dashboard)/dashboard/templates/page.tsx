
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowDownTrayIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

type Template = {
  _id: string;
  name: string;
  backgroundUrl: string;
  category?: string;
};

const categories = [
  { label: "All designs", value: "All" },
  { label: "Festivals", value: "Festival" },
  { label: "Special offers", value: "Offer" },
  { label: "Business", value: "Business" },
  { label: "Social media", value: "Social" },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const [preview, setPreview] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  // FETCH TEMPLATES
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/templates");

        if (!res.ok) {
          throw new Error("We couldn't load the designs. Please try again.");
        }

        const data = await res.json();

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.templates)
            ? data.templates
            : [];

        setTemplates(list);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  // SEARCH AND CATEGORY FILTER
  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory =
        category === "All" || template.category === category;

      const matchesSearch = template.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [templates, search, category]);

  // GENERATE POST
  const handleGenerate = async (templateId: string) => {
    try {
      setGeneratingId(templateId);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ templateId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "We couldn't create your post.");
      }

      if (!data.imageUrl) {
        throw new Error("Your post was created, but its preview is unavailable.");
      }

      setPreview(data.imageUrl);
      setDownloadError("");
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setGeneratingId(null);
    }
  };

  // DOWNLOAD POST
  const handleDownload = async () => {
    if (!preview) return;

    try {
      setDownloading(true);
      setDownloadError("");

      const res = await fetch(preview);

      if (!res.ok) {
        throw new Error("Download failed. Please try again.");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "ebrandix-post.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      setDownloadError(
        err instanceof Error
          ? err.message
          : "Unable to download your post."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">

      {/* PAGE HEADING */}
      <div>
        <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
          <SparklesIcon className="h-4 w-4" />
          Your design collection
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Choose a design
        </h1>

        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          Find a design you like and create a post for your business.
        </p>
      </div>

      {/* SEARCH */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">

        <div className="relative w-full">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            placeholder="Search designs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
          />
        </div>

        {/* CATEGORIES */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Browse by category
          </p>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item.value}
                onClick={() => setCategory(item.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === item.value
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTS HEADING */}
      {!loading && !error && (
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800">
            {category === "All"
              ? "All designs"
              : categories.find((item) => item.value === category)?.label}
            <span className="ml-2 text-sm font-normal text-slate-400">
              ({filteredTemplates.length})
            </span>
          </h2>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-square rounded-2xl bg-slate-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-slate-200" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-700">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && filteredTemplates.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
          <MagnifyingGlassIcon className="mx-auto h-10 w-10 text-slate-300" />

          <h3 className="mt-4 text-lg font-semibold text-slate-800">
            No designs found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Try another search or choose a different category.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Show all designs
          </button>
        </div>
      )}

      {/* TEMPLATE GRID */}
      {!loading && !error && filteredTemplates.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

          {filteredTemplates.map((template) => (
            <div
              key={template._id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={template.backgroundUrl}
                  alt={template.name}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                />

                {template.category && (
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-slate-700 shadow-sm">
                    {categories.find(
                      (item) => item.value === template.category
                    )?.label || template.category}
                  </span>
                )}
              </div>

              {/* DETAILS */}
              <div className="p-3">
                <h3 className="truncate text-sm font-semibold text-slate-800">
                  {template.name}
                </h3>

                <button
                  onClick={() => handleGenerate(template._id)}
                  disabled={generatingId !== null}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                >
                  {generatingId === template._id ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="h-4 w-4" />
                      Use this design
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* GENERATED POST PREVIEW MODAL */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Your post preview"
            className="relative max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              aria-label="Close preview"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>

            <div className="mb-4 pr-10">
              <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                <SparklesIcon className="h-4 w-4" />
                Your post is ready!
              </div>

              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Here's your post
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Preview your design and download it when you're ready.
              </p>
            </div>

            <img
              src={preview}
              alt="Your generated business post"
              className="mx-auto max-h-[55vh] w-full rounded-xl border border-slate-100 object-contain"
            />

            {downloadError && (
              <p className="mt-3 text-sm text-red-600">
                {downloadError}
              </p>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <ArrowDownTrayIcon className="h-5 w-5" />
                {downloading ? "Downloading..." : "Download post"}
              </button>

              <button
                onClick={() => setPreview(null)}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Choose another design
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
