
"use client";

import BusinessCard from "@/app/components/business/BusinessCard";
import BusinessEmpty from "@/app/components/business/BusinessEmpty";
import { useCallback, useEffect, useState } from "react";

export default function BusinessPage() {
  const [business, setBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBusiness = useCallback(async () => {
    try {
      setError("");

      const res = await fetch("/api/business", {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Unable to load business details.");
      }

      setBusiness(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusiness();
  }, [fetchBusiness]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Your business profile
        </p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          My Business
        </h1>

        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          Manage your business details. We'll use them when creating your posts.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-700">{error}</p>

          <button
            onClick={() => {
              setLoading(true);
              fetchBusiness();
            }}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      ) : business ? (
        <BusinessCard data={business} />
      ) : (
        <BusinessEmpty onBusinessCreated={fetchBusiness} />
      )}
    </div>
  );
}
