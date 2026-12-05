
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import LayoutBuilder from '@/app/components/builder/LayoutBuilder';
import AdminLayout from '@/app/components/layout/AdminLayout';

export default function EditPage() {
  const params = useParams();
  const id = params.id as string;

  const [layout, setLayout] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const fetchLayout = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const res = await fetch(`/api/admin/layouts/${id}`, {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load layout.");
      }

      // Important: Store actual layout, not complete API response
      setLayout(data.layout);

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load layout."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);


  useEffect(() => {
    fetchLayout();
  }, [fetchLayout]);

  const handleUpdate = async (data: any) => {
    const res = await fetch(`/api/admin/layouts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await res.json().catch(() => ({}));

    if (!res.ok || result.success === false) {
      throw new Error(result.message || 'Failed to update layout.');
    }

    setLayout(result.layout || data);
  };

  return (
    <AdminLayout>
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
            <p className="mt-4 text-sm text-slate-500">
              Loading layout...
            </p>
          </div>
        </div>
      ) : error ? (
        <div className="m-6 rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-700">{error}</p>
          <button
            onClick={fetchLayout}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      ) : layout ? (
        <LayoutBuilder
          initialData={layout}
          onSave={handleUpdate}
        />
      ) : null}
    </AdminLayout>
  );
}
