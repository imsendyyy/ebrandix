
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowLeftIcon,
    PhotoIcon,
    CloudArrowUpIcon,
    CheckCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import AdminLayout from '@/app/components/layout/AdminLayout';

interface Layout {
    _id: string;
    name: string;
    width?: number;
    height?: number;
    fields?: {
        key: string;
        type?: string;
        x: number;
        y: number;
        fontSize?: number;
        color?: string;
        width?: number;
        height?: number;
    }[];
}

export default function TemplateAdminUI() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [layoutId, setLayoutId] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const [layouts, setLayouts] = useState<Layout[]>([]);
    const [loadingLayouts, setLoadingLayouts] = useState(true);
    const [selectedLayout, setSelectedLayout] = useState<Layout | null>(null);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Load available layouts
    useEffect(() => {
        const loadLayouts = async () => {
            try {
                const res = await fetch('/api/admin/layouts', {
                    cache: 'no-store',
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || 'Failed to load layouts.');
                }

                const layoutList = Array.isArray(data)
                    ? data
                    : data.layouts || [];

                setLayouts(layoutList);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Unable to load layouts.'
                );
            } finally {
                setLoadingLayouts(false);
            }
        };

        loadLayouts();
    }, []);

    // Clean up temporary image preview URLs
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const selected = e.target.files?.[0];

        if (!selected) return;

        if (!selected.type.startsWith('image/')) {
            setError('Please select a valid image file.');
            return;
        }

        setError('');
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (!name.trim() || !category.trim() || !layoutId || !file) {
            setError('Please complete all fields and upload a background image.');
            return;
        }

        try {
            setSubmitting(true);

            const formData = new FormData();
            formData.append('file', file);
            formData.append('name', name.trim());
            formData.append('category', category.trim());
            formData.append('layoutId', layoutId);

            const res = await fetch('/api/admin/template', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok || data.success === false) {
                throw new Error(data.message || 'Failed to create template.');
            }

            setSuccess('Template created successfully!');

            setTimeout(() => {
                router.push('/admin/templates');
                router.refresh();
            }, 800);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Layout preview uses the saved layout's real dimensions.
    const layoutWidth = selectedLayout?.width || 1080;
    const layoutHeight = selectedLayout?.height || 1080;

    return (
        <AdminLayout>
            <div className="min-h-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Page heading */}
                    <div className="mb-8">
                        <Link
                            href="/admin/templates"
                            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
                        >
                            <ArrowLeftIcon className="h-4 w-4" />
                            Back to Templates
                        </Link>

                        <p className="text-sm font-medium text-indigo-600">
                            Content Management
                        </p>

                        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Create Template
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Upload a poster background and connect it with a layout.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">

                            {/* Left: Form */}
                            <div className="space-y-6 xl:col-span-2">

                                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Template Details
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Enter the basic information for this template.
                                    </p>

                                    <div className="mt-6 space-y-5">
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                                Template Name
                                            </label>

                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="e.g. Diwali Festival Poster"
                                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                                Category
                                            </label>

                                            <input
                                                type="text"
                                                value={category}
                                                onChange={(e) => setCategory(e.target.value)}
                                                placeholder="e.g. Festival, Motivation"
                                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                                Select Layout
                                            </label>

                                            <select
                                                value={layoutId}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setLayoutId(value);

                                                    const layout = layouts.find(
                                                        (item) => item._id === value
                                                    );

                                                    setSelectedLayout(layout || null);
                                                }}
                                                disabled={loadingLayouts}
                                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
                                                required
                                            >
                                                <option value="">
                                                    {loadingLayouts
                                                        ? 'Loading layouts...'
                                                        : 'Choose a layout'}
                                                </option>

                                                {layouts.map((layout) => (
                                                    <option
                                                        key={layout._id}
                                                        value={layout._id}
                                                    >
                                                        {layout.name}
                                                    </option>
                                                ))}
                                            </select>

                                            {!loadingLayouts && layouts.length === 0 && (
                                                <p className="mt-2 text-xs text-amber-600">
                                                    No layouts available. Create a layout first.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Upload */}
                                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Background Image
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Upload the image that will be used as the poster background.
                                    </p>

                                    <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                            <CloudArrowUpIcon className="h-6 w-6" />
                                        </div>

                                        <p className="mt-4 text-sm font-semibold text-slate-800">
                                            {file ? file.name : 'Click to upload an image'}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Select an image from your device
                                        </p>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleFileChange}
                                        />
                                    </label>

                                    {file && (
                                        <div className="mt-3 flex items-center gap-2 text-sm text-emerald-600">
                                            <CheckCircleIcon className="h-5 w-5" />
                                            Image selected successfully
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right: Preview */}
                            <div className="xl:col-span-3">
                                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="mb-5">
                                        <h2 className="text-lg font-bold text-slate-900">
                                            Template Preview
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Preview how your background and layout fields fit together.
                                        </p>
                                    </div>

                                    <div className="flex justify-center rounded-2xl bg-slate-100 p-4 sm:p-6">
                                        <div
                                            className="relative w-full max-w-[540px] overflow-hidden rounded-xl bg-slate-200 shadow-md"
                                            style={{
                                                aspectRatio: `${layoutWidth} / ${layoutHeight}`,
                                            }}
                                        >
                                            {preview && (
                                                <img
                                                    src={preview}
                                                    alt="Template background preview"
                                                    className="absolute inset-0 h-full w-full object-cover"
                                                />
                                            )}

                                            {!preview && (
                                                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                                                    <PhotoIcon className="h-14 w-14" />
                                                    <p className="mt-3 text-sm font-medium">
                                                        Background preview
                                                    </p>
                                                </div>
                                            )}

                                            {selectedLayout?.fields?.map((field, index) => (
                                                <div
                                                    key={`${field.key}-${index}`}
                                                    className="absolute flex items-center justify-center whitespace-nowrap font-semibold"
                                                    style={{
                                                        left: `${(field.x / layoutWidth) * 100}%`,
                                                        top: `${(field.y / layoutHeight) * 100}%`,
                                                        width: field.width
                                                            ? `${(field.width / layoutWidth) * 100}%`
                                                            : 'auto',
                                                        height: field.height
                                                            ? `${(field.height / layoutHeight) * 100}%`
                                                            : 'auto',
                                                        fontSize: `${(field.fontSize || 16) * (540 / layoutWidth)}px`,
                                                        color: field.color || '#ffffff',
                                                    }}
                                                >
                                                    {field.key === 'logo' ? (
                                                        <div className="flex h-full w-full items-center justify-center bg-white/90 text-xs text-slate-700">
                                                            LOGO
                                                        </div>
                                                    ) : (
                                                        field.key.toUpperCase()
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <p className="mt-3 text-center text-xs text-slate-400">
                                        {selectedLayout
                                            ? `Layout: ${selectedLayout.name} (${layoutWidth} × ${layoutHeight})`
                                            : 'Select a layout to see its fields in the preview.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Feedback */}
                        {error && (
                            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                                {success}
                            </div>
                        )}

                        {/* Submit */}
                        <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                            <Link
                                href="/admin/templates"
                                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={submitting || loadingLayouts || layouts.length === 0}
                                className="rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting ? 'Creating Template...' : 'Create Template'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
