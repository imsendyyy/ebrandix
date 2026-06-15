'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/app/components/layout/AdminLayout";

export default function LayoutListPage() {
    const [layouts, setLayouts] = useState([]);
    const router = useRouter();



    useEffect(() => {
        const fetchLayouts = async () => {
            try {
                const res = await fetch("/api/admin/layouts");
                const data = await res.json();
                setLayouts(data);
            } catch (err) {
                console.error("Failed to fetch layouts", err);
            }
        };

        fetchLayouts();
    }, []);

    const handleDelete = async (id: string) => {
        await fetch(`/api/layouts/${id}`, {
            method: "DELETE",
        });

        fetchLayouts(); // refresh
    };

    return (
        <AdminLayout>

            <div className="p-6 text-gray-900">
                <div className="flex justify-between mb-4">
                    <h1 className="text-xl font-bold">Layouts</h1>

                    <button
                        onClick={() => router.push("/admin/layouts/create")}
                        className="bg-blue-500 text-white px-4 py-2"
                    >
                        ➕ New Layout
                    </button>
                </div>

                <div className="space-y-3">
                    {layouts.map((layout: any) => (
                        <div
                            key={layout._id}
                            className="border p-3 flex justify-between items-center"
                        >
                            <div>
                                <p className="font-medium">{layout.name}</p>
                                <p className="text-sm text-gray-500">
                                    {layout.fields?.length} fields
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        router.push(`/admin/layouts/edit/${layout._id}`)
                                    }
                                    className="px-3 py-1 border"
                                >
                                    ✏️ Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(layout._id)}
                                    className="px-3 py-1 bg-red-500 text-white"
                                >
                                    🗑 Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}