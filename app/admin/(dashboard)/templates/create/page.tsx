'use client';

import { useEffect, useState } from 'react';
import { UploadCloud} from 'lucide-react';
import AdminLayout from '@/app/components/layout/AdminLayout';

export default function TemplateAdminUI() {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [layoutId, setLayoutId] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

   const [layouts, setLayouts] = useState<any[]>([]);
    const [selectedLayout, setSelectedLayout] = useState<any>(null);

    const handleFileChange = (e: any) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            setPreview(URL.createObjectURL(selected));
        }
    };

    const handleSubmit = async () => {
        if (!file) return alert('Upload image');

        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', name);
        formData.append('category', category);
        formData.append('layoutId', layoutId);

        await fetch('/api/admin/template', {
            method: 'POST',
            body: formData,
        });

        setName('');
        setCategory('');
        setLayoutId('');
        setFile(null);
        setPreview(null);
    };

    useEffect(() => {
  const loadLayouts = async () => {
    try {
      const res = await fetch('/api/admin/layouts');

      if (!res.ok) {
        console.error('Failed to fetch layouts');
        return;
      }

      const data = await res.json();
      setLayouts(data);
    } catch (err) {
      console.error(err);
    }
  };

  loadLayouts();
}, []);

    return (
        <AdminLayout>

        <div className=" bg-white text-gray-900 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Create Template</h1>

                <div className="grid gap-4">
                    <input
                        className="p-3 rounded-xl bg-white border border-zinc-700"
                        placeholder="Template Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        className="p-3 rounded-xl bg-white border border-zinc-700"
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />

                    <select
                        className="p-3 rounded-xl border"
                        value={layoutId}
                        onChange={(e) => {
                            setLayoutId(e.target.value);
                            const layout = layouts.find((l: any) => l._id === e.target.value);
                            setSelectedLayout(layout);
                        }}
                    >
                        <option value="">Select Layout</option>
                        {layouts.map((l: any) => (
                            <option key={l._id} value={l._id}>
                                {l.name}
                            </option>
                        ))}
                    </select>

                    <label className="border-2 border-dashed border-zinc-700 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-white transition">
                        <UploadCloud className="w-8 h-8 mb-2" />
                        <span>Upload Background</span>
                        <input type="file" hidden onChange={handleFileChange} />
                    </label>

                    <div className="relative w-[500] h-[500] bg-black rounded-xl overflow-hidden">
                        {preview && (
                            <img
                                src={preview}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        )}

                        {selectedLayout?.fields?.map((field: any, i: number) => (
                            <div
                                key={i}
                                className="absolute text-white font-semibold bg-gray-200"
                                style={{
                                    top: `${field.y}px`,
                                    left: `${field.x}px`,
                                    fontSize: field.fontSize || 16,
                                }}
                            >
                                {field.key === "logo" ? (
                                    <div className="w-12 h-12 bg-white text-black flex items-center justify-center text-xs">
                                        LOGO
                                    </div>
                                ) : (
                                    field.key.toUpperCase()
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="bg-white text-black py-3 rounded-xl border border-zink-800 cursor-pointer font-semibold hover:opacity-90"
                    >
                        Preview
                    </button>
                </div>
            </div>
        </div>
        </AdminLayout>
    );
}
