'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import LayoutBuilder from "@/app/components/builder/LayoutBuilder";
import AdminLayout from "@/app/components/layout/AdminLayout";

export default function EditPage() {
  const { id } = useParams();
  const [layout, setLayout] = useState(null);

  useEffect(() => {
    const fetchLayout = async () => {
      const res = await fetch(`/api/layouts/${id}`);
      const data = await res.json();
      setLayout(data);
    };

    fetchLayout();
  }, [id]);

  const handleUpdate = async (data: any) => {
    await fetch(`/api/admin/layouts/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });

    alert("Updated ✅");
  };

  if (!layout) return <p>Loading...</p>;

  return (
    <AdminLayout>

        <LayoutBuilder
          initialData={layout}
          onSave={handleUpdate}
        />
    </AdminLayout>
  );
}