"use client";

import { CATEGORIES } from "@/lib/constants/categories";
import { useState } from "react";

export default function BusinessForm({ onSuccess }: any) {
    const [form, setForm] = useState({
        businessName: "",
        phone: "",
        category: "",
        address: "",
    });

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [errors, setErrors] = useState<any>({});
    const [loading, setLoading] = useState(false);

    // 🔍 Validate
    const validate = () => {
        const newErrors: any = {};

        if (!form.businessName.trim()) {
            newErrors.businessName = "Business name is required";
        }

        if (!form.phone) {
            newErrors.phone = "Phone number is required";
        } else if (form.phone.length !== 10) {
            newErrors.phone = "Phone must be exactly 10 digits";
        }

        if (!form.category.trim()) {
            newErrors.category = "Category is required";
        }

        if (!file) {
            newErrors.logo = "Logo is required";
        }

        return newErrors;
    };

    // 📁 File Change
    const handleFileChange = (e: any) => {
        const selected = e.target.files?.[0];

        if (!selected) return;

        // Only PNG
        if (selected.type !== "image/png") {
            setErrors((prev: any) => ({
                ...prev,
                logo: "Only PNG files are allowed",
            }));
            return;
        }

        setFile(selected);
        setErrors((prev: any) => ({ ...prev, logo: null }));

        // Preview
        const url = URL.createObjectURL(selected);
        setPreview(url);
    };

    // 🚀 Submit
    const handleSubmit = async () => {
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("userId", "69cc088e234fdc9a5589216e"); // temp
        formData.append("businessName", form.businessName);
        formData.append("phone", form.phone);
        formData.append("category", form.category);
        formData.append("address", form.address);
        formData.append("logo", file as Blob);

        try {
            const res = await fetch("/api/business", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            onSuccess(data.data);
        } catch (err: any) {
            setErrors({ api: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-5">
            <h2 className="text-xl font-semibold">Register Business</h2>

            {/* Business Name */}
            <div>
                <label className="text-sm text-white/70">Business Name *</label>
                <input
                    className="w-full mt-1 p-2 rounded bg-white/5 border border-white/10"
                    onChange={(e) =>
                        setForm({ ...form, businessName: e.target.value })
                    }
                />
                {errors.businessName && (
                    <p className="text-red-400 text-xs mt-1">
                        {errors.businessName}
                    </p>
                )}
            </div>

            {/* Phone */}
            <div>
                <label className="text-sm text-white/70">Phone Number *</label>
                <input
                    value={form.phone}
                    maxLength={10}
                    className="w-full mt-1 p-2 rounded bg-white/5 border border-white/10"
                    onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, ""); // only numbers
                        setForm({ ...form, phone: value });
                    }}
                />
                {errors.phone && (
                    <p className="text-red-400 text-xs mt-1">
                        {errors.phone}
                    </p>
                )}
            </div>

            {/* Category */}
            <div>
                <label className="text-sm text-white/70">Category *</label>

                <select
                    value={form.category}
                    className="w-full mt-1 p-2 rounded bg-[#0B0F1A] border border-white/10"
                    onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                    }
                >
                    <option value="">Select category</option>

                    {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.icon} {cat.name}
                        </option>
                    ))}
                </select>

                {errors.category && (
                    <p className="text-red-400 text-xs mt-1">
                        {errors.category}
                    </p>
                )}
            </div>

            {/* Address */}
            <div>
                <label className="text-sm text-white/70">Address</label>
                <input
                    className="w-full mt-1 p-2 rounded bg-white/5 border border-white/10"
                    onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                    }
                />
            </div>

            {/* Logo Upload */}
            <div>
                <label className="text-sm text-white/70">Logo (PNG only) *</label>
                <input
                    type="file"
                    accept="image/png"
                    className="mt-2"
                    onChange={handleFileChange}
                />

                {errors.logo && (
                    <p className="text-red-400 text-xs mt-1">
                        {errors.logo}
                    </p>
                )}

                {/* Preview */}
                {preview && (
                    <img
                        src={preview}
                        alt="logo preview"
                        className="mt-3 w-16 h-16 rounded object-cover border border-white/10"
                    />
                )}
            </div>

            {/* API Error */}
            {errors.api && (
                <p className="text-red-400 text-sm">{errors.api}</p>
            )}

            {/* Submit */}
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-2 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90"
            >
                {loading ? "Creating..." : "Create Business"}
            </button>
        </div>
    );
}