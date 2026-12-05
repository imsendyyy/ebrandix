
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

import AdminLayout from '@/app/components/layout/AdminLayout';

import {
    ArrowLeftIcon,
    BuildingStorefrontIcon,
    PhoneIcon,
    MapPinIcon,
    EnvelopeIcon,
    UserIcon,
    CalendarDaysIcon,
    LockClosedIcon,
    CheckCircleIcon,
    ShieldCheckIcon,
} from '@heroicons/react/24/outline';

interface Business {
    _id: string;
    businessName: string;
    phone: string;
    logo: string;
    category: string;
    address?: string;
    isLocked: boolean;
    plan: string;
    createdAt: string;
    updatedAt: string;
    userId?: {
        _id: string;
        name: string;
        email: string;
        isVerified: boolean;
        createdAt?: string;
    } | null;
}

export default function BusinessDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [business, setBusiness] = useState<Business | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchBusiness = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const res = await fetch(`/api/admin/businesses/${id}`, {
                cache: 'no-store',
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(
                    data.error || 'Failed to load business details.'
                );
            }

            setBusiness(data.business);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong.'
            );
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchBusiness();
    }, [fetchBusiness]);

    const formatDate = (date?: string) => {
        if (!date) return '—';

        return new Date(date).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const formatCategory = (category: string) => {
        return category
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    return (
        <AdminLayout>
            <div className="min-h-full bg-slate-50 p-5 md:p-8">

                {/* Header */}
                <div className="mb-7">
                    <Link
                        href="/admin/businesses"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        Back to Businesses
                    </Link>

                    <div>
                        <p className="text-sm text-slate-500">
                            Admin / Businesses / Details
                        </p>

                        <h1 className="mt-2 text-2xl font-bold text-slate-900">
                            Business Details
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            View business information and its owner account.
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex min-h-80 items-center justify-center">
                        <div className="text-center">
                            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
                            <p className="mt-3 text-sm text-slate-500">
                                Loading business details...
                            </p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                        <p className="text-sm text-red-700">{error}</p>

                        <button
                            onClick={fetchBusiness}
                            className="mt-3 text-sm font-semibold text-red-700 underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : business ? (
                    <div className="space-y-6">

                        {/* Business Overview */}
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="h-28 bg-gradient-to-r from-indigo-600 to-violet-500" />

                            <div className="px-6 pb-6">
                                <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                    <div className="flex items-end gap-4">
                                        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-white shadow-sm">
                                            <img
                                                src={business.logo}
                                                alt={business.businessName}
                                                className="h-full w-full object-contain p-2"
                                            />
                                        </div>

                                        <div className="pb-1">
                                            <h2 className="text-xl font-bold text-slate-900">
                                                {business.businessName}
                                            </h2>

                                            <p className="mt-1 text-sm text-slate-500">
                                                {formatCategory(business.category)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 pb-1">
                                        <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold capitalize text-slate-700">
                                            {business.plan} Plan
                                        </span>

                                        {business.isLocked ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                                                <LockClosedIcon className="h-4 w-4" />
                                                Locked
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                                                <CheckCircleIcon className="h-4 w-4" />
                                                Active
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Information Grid */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                            {/* Business Information */}
                            <InfoCard
                                title="Business Information"
                                icon={<BuildingStorefrontIcon className="h-5 w-5" />}
                            >
                                <InfoRow
                                    label="Business Name"
                                    value={business.businessName}
                                />

                                <InfoRow
                                    label="Category"
                                    value={formatCategory(business.category)}
                                />

                                <InfoRow
                                    label="Phone Number"
                                    value={business.phone}
                                    icon={<PhoneIcon className="h-4 w-4" />}
                                />

                                <InfoRow
                                    label="Address"
                                    value={business.address || 'Not provided'}
                                    icon={<MapPinIcon className="h-4 w-4" />}
                                />

                                <InfoRow
                                    label="Business ID"
                                    value={business._id}
                                    copyable
                                />
                            </InfoCard>

                            {/* Owner Information */}
                            <InfoCard
                                title="Owner Account"
                                icon={<UserIcon className="h-5 w-5" />}
                            >
                                <InfoRow
                                    label="Owner Name"
                                    value={business.userId?.name || 'Unknown'}
                                />

                                <InfoRow
                                    label="Email Address"
                                    value={business.userId?.email || 'Not available'}
                                    icon={<EnvelopeIcon className="h-4 w-4" />}
                                />

                                <InfoRow
                                    label="Account Verification"
                                    value={
                                        business.userId?.isVerified
                                            ? 'Verified'
                                            : 'Not verified'
                                    }
                                    icon={<ShieldCheckIcon className="h-4 w-4" />}
                                />

                                <InfoRow
                                    label="User ID"
                                    value={business.userId?._id || 'Not available'}
                                    copyable
                                />
                            </InfoCard>

                            {/* Plan & Access */}
                            <InfoCard
                                title="Plan & Access"
                                icon={<ShieldCheckIcon className="h-5 w-5" />}
                            >
                                <InfoRow
                                    label="Current Plan"
                                    value={business.plan.toUpperCase()}
                                />

                                <InfoRow
                                    label="Business Access"
                                    value={business.isLocked ? 'Locked' : 'Active'}
                                />

                                <InfoRow
                                    label="Account Owner Status"
                                    value={
                                        business.userId?.isVerified
                                            ? 'Verified'
                                            : 'Unverified'
                                    }
                                />
                            </InfoCard>

                            {/* Timeline */}
                            <InfoCard
                                title="Activity"
                                icon={<CalendarDaysIcon className="h-5 w-5" />}
                            >
                                <InfoRow
                                    label="Business Created"
                                    value={formatDate(business.createdAt)}
                                />

                                <InfoRow
                                    label="Last Updated"
                                    value={formatDate(business.updatedAt)}
                                />

                                <InfoRow
                                    label="User Registered"
                                    value={formatDate(business.userId?.createdAt)}
                                />
                            </InfoCard>

                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => router.push('/admin/businesses')}
                                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                            >
                                Back to Businesses
                            </button>
                        </div>

                    </div>
                ) : null}
            </div>
        </AdminLayout>
    );
}

function InfoCard({
    title,
    icon,
    children,
}: {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    {icon}
                </div>

                <h3 className="font-semibold text-slate-900">
                    {title}
                </h3>
            </div>

            <div className="divide-y divide-slate-100">
                {children}
            </div>
        </div>
    );
}

function InfoRow({
    label,
    value,
    icon,
    copyable = false,
}: {
    label: string;
    value: string;
    icon?: React.ReactNode;
    copyable?: boolean;
}) {
    return (
        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between">
            <span className="text-xs font-medium text-slate-400">
                {label}
            </span>

            <div className="flex max-w-full items-center gap-2 sm:max-w-[65%]">
                {icon && (
                    <span className="shrink-0 text-slate-400">
                        {icon}
                    </span>
                )}

                <span className="break-all text-sm font-medium text-slate-700">
                    {value}
                </span>

                {copyable && value !== 'Not available' && (
                    <button
                        type="button"
                        title="Copy"
                        onClick={() => navigator.clipboard.writeText(value)}
                        className="shrink-0 text-xs text-indigo-600 hover:text-indigo-800"
                    >
                        Copy
                    </button>
                )}
            </div>
        </div>
    );
}
