
'use client';

import { useRouter } from 'next/navigation';
import LayoutBuilder from '@/app/components/builder/LayoutBuilder';
import AdminLayout from '@/app/components/layout/AdminLayout';

export default function CreatePage() {
    const router = useRouter();

    const handleSave = async (data: any) => {
        const res = await fetch('/api/admin/layouts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await res.json().catch(() => ({}));

        if (!res.ok || result.success === false) {
            throw new Error(result.message || 'Failed to create layout.');
        }

        router.push('/admin/layouts');
    };

    return (
        <AdminLayout>
            <LayoutBuilder onSave={handleSave} />
        </AdminLayout>
    );
}
