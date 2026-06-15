'use client';

import AdminLayout from '@/app/components/layout/AdminLayout';
import { useEffect, useState } from 'react';

// 🔹 Template Card Component
function TemplateCard({ template, refresh }: any) {
    const handleDelete = async () => {
        await fetch(`/api/admin/template/${template._id}`, {
            method: 'DELETE',
        });
        refresh();
    };

    const handleToggle = async () => {
        await fetch(`/api/admin/template/${template._id}/toggle`, {
            method: 'PATCH',
        });
        refresh();
    };

    return (
        
        <div className="bg-zinc-900 rounded-2xl overflow-hidden shadow hover:scale-[1.02] transition">
            <img
                src={template.backgroundUrl}
                className="h-40 w-full object-cover"
            />

            <div className="p-4 bg-white">
                <h3 className="font-semibold text-lg">{template.name}</h3>
                <p className="text-sm text-zinc-400">{template.category}</p>

                <div className="flex justify-between items-center mt-4">
                    <button
                        onClick={handleToggle}
                        className={`px-3 py-1 rounded-lg text-sm ${template.isActive ? 'bg-green-500' : 'bg-zinc-700'
                            }`}
                    >
                        {template.isActive ? 'Active' : 'Inactive'}
                    </button>

                    <button
                        onClick={handleDelete}
                        className="px-3 py-1 bg-red-500 rounded-lg text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

// 🔹 Main Page
export default function TemplatesPage() {
    const [templates, setTemplates] = useState([]);

    const fetchTemplates = async () => {
        const res = await fetch('/api/admin/templates');
        const data = await res.json();
        setTemplates(data.templates);
    };

    useEffect(() => {
        const loadTemplates = async () => {
            try {
                const res = await fetch('/api/admin/template');
                const data = await res.json();
                setTemplates(data.templates);
            } catch (err) {
                console.error(err);
            }
        };

        loadTemplates();
    }, []);

    return (
        <AdminLayout>
        <div className="min-h-screen bg-white text-gray-900 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Templates</h1>

                    <a
                        href="/admin/templates/create"
                        className="bg-white text-black px-4 py-2 rounded-xl font-semibold"
                    >
                        + Create Template
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {templates.map((t: any) => (
                        <TemplateCard key={t._id} template={t} refresh={fetchTemplates} />
                    ))}
                </div>
            </div>
        </div>
        </AdminLayout>
    );
}
