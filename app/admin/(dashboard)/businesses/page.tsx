
'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '@/app/components/layout/AdminLayout';

import {
    BuildingStorefrontIcon,
    MagnifyingGlassIcon,
    EyeIcon,
    PhoneIcon,
    MapPinIcon,
    LockClosedIcon,
    CheckCircleIcon,
    ArrowPathIcon,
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
    userId?: {
        _id: string;
        name: string;
        email: string;
        isVerified: boolean;
    } | null;
}

interface BusinessStats {
    totalBusinesses: number;
    freeBusinesses: number;
    proBusinesses: number;
    agencyBusinesses: number;
    lockedBusinesses: number;
}

const emptyStats: BusinessStats = {
    totalBusinesses: 0,
    freeBusinesses: 0,
    proBusinesses: 0,
    agencyBusinesses: 0,
    lockedBusinesses: 0,
};

export default function BusinessesPage() {
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [stats, setStats] = useState<BusinessStats>(emptyStats);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchBusinesses = useCallback(async (searchValue = '') => {
        try {
            setError('');

            const query = searchValue
                ? `?search=${encodeURIComponent(searchValue)}`
                : '';

            const res = await fetch(`/api/admin/businesses${query}`, {
                cache: 'no-store',
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(
                    data.error || 'Failed to fetch businesses.'
                );
            }

            setBusinesses(data.businesses || []);
            setStats(data.stats || emptyStats);

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(true);
            fetchBusinesses(search);
        }, 400);

        return () => clearTimeout(timer);
    }, [search, fetchBusinesses]);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const formatCategory = (category: string) => {
        return category
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const planBadge = (plan: string) => {
        switch (plan?.toLowerCase()) {
            case 'pro':
                return 'bg-indigo-50 text-indigo-700';
            case 'agency':
                return 'bg-purple-50 text-purple-700';
            default:
                return 'bg-slate-100 text-slate-600';
        }
    };

    return (
        <AdminLayout>
            <div className="min-h-full bg-slate-50 p-5 md:p-8">

                {/* Page Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span>Admin</span>
                            <span>/</span>
                            <span className="text-slate-800">Businesses</span>
                        </div>

                        <h1 className="mt-2 text-2xl font-bold text-slate-900">
                            Businesses
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Manage registered businesses and their account details.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setLoading(true);
                            fetchBusinesses(search);
                        }}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
                    >
                        <ArrowPathIcon className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>

                {/* Statistics */}
                <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <StatCard
                        title="Total Businesses"
                        value={stats.totalBusinesses}
                        icon={<BuildingStorefrontIcon className="h-6 w-6" />}
                        color="indigo"
                    />

                    <StatCard
                        title="Free Plan"
                        value={stats.freeBusinesses}
                        icon={<CheckCircleIcon className="h-6 w-6" />}
                        color="slate"
                    />

                    <StatCard
                        title="Pro Plan"
                        value={stats.proBusinesses}
                        icon={<CheckCircleIcon className="h-6 w-6" />}
                        color="emerald"
                    />

                    <StatCard
                        title="Locked Businesses"
                        value={stats.lockedBusinesses}
                        icon={<LockClosedIcon className="h-6 w-6" />}
                        color="amber"
                    />

                </div>

                {/* Business Table */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold text-slate-900">
                                All Businesses
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                {businesses.length} businesses shown
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search business, phone..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>
                    </div>

                    {error ? (
                        <div className="p-10 text-center">
                            <p className="text-sm text-red-600">{error}</p>
                            <button
                                onClick={() => {
                                    setLoading(true);
                                    fetchBusinesses(search);
                                }}
                                className="mt-3 text-sm font-semibold text-indigo-600 hover:underline"
                            >
                                Try again
                            </button>
                        </div>
                    ) : loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <div className="text-center">
                                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
                                <p className="mt-3 text-sm text-slate-500">
                                    Loading businesses...
                                </p>
                            </div>
                        </div>
                    ) : businesses.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
                            <BuildingStorefrontIcon className="h-12 w-12 text-slate-300" />
                            <h3 className="mt-3 font-semibold text-slate-800">
                                No businesses found
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                                Try searching with a different name or phone number.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        <th className="px-5 py-4">Business</th>
                                        <th className="px-5 py-4">Owner</th>
                                        <th className="px-5 py-4">Contact</th>
                                        <th className="px-5 py-4">Category</th>
                                        <th className="px-5 py-4">Plan</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {businesses.map((business) => (
                                        <tr
                                            key={business._id}
                                            className="transition hover:bg-slate-50/70"
                                        >
                                            {/* Business */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={business.logo}
                                                        alt={business.businessName}
                                                        className="h-11 w-11 rounded-xl border border-slate-200 bg-white object-contain p-1"
                                                    />

                                                    <div>
                                                        <p className="font-semibold text-slate-800">
                                                            {business.businessName}
                                                        </p>
                                                        <p className="mt-1 text-xs text-slate-400">
                                                            Joined {formatDate(business.createdAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Owner */}
                                            <td className="px-5 py-4">
                                                <p className="text-sm font-medium text-slate-700">
                                                    {business.userId?.name || 'Unknown'}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-400">
                                                    {business.userId?.email || 'No email'}
                                                </p>
                                                {business.userId && (
                                                    <p className={`mt-1 text-[10px] font-semibold ${
                                                        business.userId.isVerified
                                                            ? 'text-emerald-600'
                                                            : 'text-amber-600'
                                                    }`}>
                                                        {business.userId.isVerified
                                                            ? 'Verified account'
                                                            : 'Unverified account'}
                                                    </p>
                                                )}
                                            </td>

                                            {/* Contact */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <PhoneIcon className="h-4 w-4 text-slate-400" />
                                                    {business.phone}
                                                </div>
                                                {business.address && (
                                                    <div className="mt-1 flex max-w-48 items-center gap-1 text-xs text-slate-400">
                                                        <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                                                        <span className="truncate">
                                                            {business.address}
                                                        </span>
                                                    </div>
                                                )}
                                            </td>

                                            {/* Category */}
                                            <td className="px-5 py-4">
                                                <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                                                    {formatCategory(business.category)}
                                                </span>
                                            </td>

                                            {/* Plan */}
                                            <td className="px-5 py-4">
                                                <span className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold capitalize ${planBadge(business.plan)}`}>
                                                    {business.plan}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-5 py-4">
                                                {business.isLocked ? (
                                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700">
                                                        <LockClosedIcon className="h-3.5 w-3.5" />
                                                        Locked
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                                                        <CheckCircleIcon className="h-3.5 w-3.5" />
                                                        Active
                                                    </span>
                                                )}
                                            </td>

                                            {/* Action */}
                                            <td className="px-5 py-4">
                                                <Link
                                                    href={`/admin/businesses/${business._id}`}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                                                >
                                                    <EyeIcon className="h-4 w-4" />
                                                    Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div>
        </AdminLayout>
    );
}

function StatCard({
    title,
    value,
    icon,
    color,
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: 'indigo' | 'slate' | 'emerald' | 'amber';
}) {
    const styles = {
        indigo: 'bg-indigo-50 text-indigo-600',
        slate: 'bg-slate-100 text-slate-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {value}
                    </h3>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles[color]}`}>
                    {icon}
                </div>
            </div>
        </div>
    );
}
