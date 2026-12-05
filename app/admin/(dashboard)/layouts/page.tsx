
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/app/components/layout/AdminLayout';
import {
    PlusIcon,
    Squares2X2Icon,
    PencilSquareIcon,
    TrashIcon,
    RectangleGroupIcon,
} from '@heroicons/react/24/outline';

interface Layout {
    _id: string;
    name: string;
    width?: number;
    height?: number;
    fields?: any[];
}

export default function LayoutListPage() {
    const [layouts, setLayouts] = useState<Layout[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const router = useRouter();

    const fetchLayouts = useCallback(async () => {
        try {
            setError('');

            const res = await fetch('/api/admin/layouts', {
                cache: 'no-store',
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Failed to load layouts.');
            }

            setLayouts(Array.isArray(data) ? data : data.layouts || []);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Unable to load layouts.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLayouts();
    }, [fetchLayouts]);

    const handleDelete = async (id: string, name: string) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError('');

            // Keeping the existing delete endpoint.
            const res = await fetch(`/api/admin/layouts/${id}`, {
                method: 'DELETE',
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(data.message || 'Failed to delete layout.');
            }

            await fetchLayouts();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Unable to delete layout.'
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <AdminLayout>
            <div className="min-h-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Heading */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-indigo-600">
                                Design Management
                            </p>

                            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Layouts
                            </h1>

                            <p className="mt-2 text-sm text-slate-500">
                                Create and manage reusable poster layouts and their fields.
                            </p>
                        </div>

                        <button
                            onClick={() => router.push('/admin/layouts/create')}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Create Layout
                        </button>
                    </div>

                    {/* Stats */}
                    {!loading && !error && (
                        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm text-slate-500">
                                    Total Layouts
                                </p>
                                <p className="mt-2 text-2xl font-bold text-slate-900">
                                    {layouts.length}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm text-slate-500">
                                    Total Fields
                                </p>
                                <p className="mt-2 text-2xl font-bold text-indigo-600">
                                    {layouts.reduce(
                                        (total, layout) =>
                                            total + (layout.fields?.length || 0),
                                        0
                                    )}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
                            <p className="mt-4 text-sm text-slate-500">
                                Loading layouts...
                            </p>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                            <p className="text-sm text-red-700">{error}</p>
                            <button
                                onClick={fetchLayouts}
                                className="mt-3 text-sm font-semibold text-red-700 underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && !error && layouts.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <Squares2X2Icon className="mx-auto h-12 w-12 text-slate-300" />

                            <h3 className="mt-4 text-lg font-semibold text-slate-900">
                                No layouts yet
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Create your first layout to start designing templates.
                            </p>

                            <button
                                onClick={() => router.push('/admin/layouts/create')}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Create Layout
                            </button>
                        </div>
                    )}

                    {/* Layout cards */}
                    {!loading && !error && layouts.length > 0 && (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {layouts.map((layout) => (
                                <div
                                    key={layout._id}
                                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                            <RectangleGroupIcon className="h-6 w-6" />
                                        </div>

                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                            {layout.width || 1080} × {layout.height || 1080}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 truncate text-lg font-bold text-slate-900">
                                        {layout.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {layout.fields?.length || 0} fields configured
                                    </p>

                                    <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                                        <button
                                            onClick={() =>
                                                router.push(`/admin/layouts/edit/${layout._id}`)
                                            }
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-50 px-3 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                        >
                                            <PencilSquareIcon className="h-4 w-4" />
                                            Edit Layout
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(layout._id, layout.name)
                                            }
                                            disabled={deletingId === layout._id}
                                            aria-label="Delete layout"
                                            className="rounded-xl border border-red-100 p-2.5 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                        >
                                            <TrashIcon className="h-5 w-5" />
                                        </button>
                                    </div>

                                    {deletingId === layout._id && (
                                        <p className="mt-2 text-center text-xs text-slate-400">
                                            Deleting...
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
