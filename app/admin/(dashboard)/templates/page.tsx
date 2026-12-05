
'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
    PlusIcon,
    PhotoIcon,
    TrashIcon,
    CheckCircleIcon,
    XCircleIcon,
} from '@heroicons/react/24/outline';
import AdminLayout from '@/app/components/layout/AdminLayout';

interface Template {
    _id: string;
    name: string;
    category: string;
    backgroundUrl: string;
    isActive: boolean;
}

function TemplateCard({
    template,
    refresh,
}: {
    template: Template;
    refresh: () => Promise<void>;
}) {
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState('');

    const handleToggle = async () => {
        try {
            setActionLoading(true);
            setError('');

            const res = await fetch(
                `/api/admin/template/${template._id}/toggle`,
                { method: 'PATCH' }
            );

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(data.message || 'Unable to update template.');
            }

            await refresh();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Something went wrong.'
            );
        } finally {
            setActionLoading(false);
        }
    };

    const handleDelete = async () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${template.name}"?`
        );

        if (!confirmed) return;

        try {
            setActionLoading(true);
            setError('');

            const res = await fetch(`/api/admin/template/${template._id}`, {
                method: 'DELETE',
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(data.message || 'Unable to delete template.');
            }

            await refresh();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Something went wrong.'
            );
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="relative aspect-[4/3] bg-slate-100">
                {template.backgroundUrl ? (
                    <img
                        src={template.backgroundUrl}
                        alt={template.name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <PhotoIcon className="h-12 w-12 text-slate-300" />
                    </div>
                )}

                <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                        template.isActive
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200 text-slate-600'
                    }`}
                >
                    {template.isActive ? 'Active' : 'Inactive'}
                </span>
            </div>

            <div className="p-5">
                <h3 className="truncate text-base font-bold text-slate-900">
                    {template.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    {template.category || 'Uncategorized'}
                </p>

                {error && (
                    <p className="mt-3 text-xs text-red-600">{error}</p>
                )}

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                    <button
                        onClick={handleToggle}
                        disabled={actionLoading}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            template.isActive
                                ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                    >
                        {template.isActive ? (
                            <XCircleIcon className="h-4 w-4" />
                        ) : (
                            <CheckCircleIcon className="h-4 w-4" />
                        )}
                        {template.isActive ? 'Deactivate' : 'Activate'}
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={actionLoading}
                        aria-label="Delete template"
                        className="rounded-xl border border-red-100 p-2.5 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    >
                        <TrashIcon className="h-5 w-5" />
                    </button>
                </div>

                {actionLoading && (
                    <p className="mt-2 text-center text-xs text-slate-400">
                        Updating...
                    </p>
                )}
            </div>
        </div>
    );
}

export default function TemplatesPage() {
    const [templates, setTemplates] = useState<Template[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchTemplates = useCallback(async () => {
        try {
            setError('');

            // Use the same endpoint as the existing template API.
            const res = await fetch('/api/admin/template', {
                cache: 'no-store',
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Failed to load templates.');
            }

            setTemplates(data.templates || []);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Unable to load templates.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTemplates();
    }, [fetchTemplates]);

    return (
        <AdminLayout>
            <div className="min-h-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {/* Page heading */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-indigo-600">
                                Content Management
                            </p>
                            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Templates
                            </h1>
                            <p className="mt-2 text-sm text-slate-500">
                                Manage your poster templates and their availability.
                            </p>
                        </div>

                        <Link
                            href="/admin/templates/create"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                            <PlusIcon className="h-5 w-5" />
                            Create Template
                        </Link>
                    </div>

                    {/* Summary */}
                    {!loading && !error && (
                        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm text-slate-500">
                                    Total Templates
                                </p>
                                <p className="mt-2 text-2xl font-bold text-slate-900">
                                    {templates.length}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm text-slate-500">
                                    Active Templates
                                </p>
                                <p className="mt-2 text-2xl font-bold text-emerald-600">
                                    {templates.filter((t) => t.isActive).length}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-sm text-slate-500">
                                    Inactive Templates
                                </p>
                                <p className="mt-2 text-2xl font-bold text-slate-600">
                                    {templates.filter((t) => !t.isActive).length}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
                            <p className="mt-4 text-sm text-slate-500">
                                Loading templates...
                            </p>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                            <p className="text-sm font-medium text-red-700">
                                {error}
                            </p>
                            <button
                                onClick={fetchTemplates}
                                className="mt-3 text-sm font-semibold text-red-700 underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Empty state */}
                    {!loading && !error && templates.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <PhotoIcon className="mx-auto h-12 w-12 text-slate-300" />
                            <h3 className="mt-4 text-lg font-semibold text-slate-900">
                                No templates yet
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                Create your first template to get started.
                            </p>
                            <Link
                                href="/admin/templates/create"
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Create Template
                            </Link>
                        </div>
                    )}

                    {/* Template grid */}
                    {!loading && !error && templates.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {templates.map((template) => (
                                <TemplateCard
                                    key={template._id}
                                    template={template}
                                    refresh={fetchTemplates}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
