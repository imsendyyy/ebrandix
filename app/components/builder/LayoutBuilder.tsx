
"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Canvas from "./Canvas";
import { FieldType } from "./types";
import { FIELD_LIBRARY } from "./fieldLibrary";
import {
    ArrowLeftIcon,
    PlusIcon,
    TrashIcon,
    RectangleStackIcon,
    CheckIcon,
    PhotoIcon,
    Squares2X2Icon,
} from "@heroicons/react/24/outline";

/* Canvas and saved layout dimensions */
const BUILDER_SIZE = 540;
const REAL_SIZE = 1080;
const SCALE = REAL_SIZE / BUILDER_SIZE;

export default function LayoutBuilder({
    initialData,
    onSave,
}: {
    initialData?: any;
    onSave: (data: any) => void | Promise<void>;
}) {
    const router = useRouter();

    const [fields, setFields] = useState<FieldType[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [layoutName, setLayoutName] = useState("");
    const [bgUrl, setBgUrl] = useState("");

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const processedFields = useMemo(() => {
        if (!initialData) return [];

        return (initialData.fields || []).map((f: any) => ({
            ...f,
            id: f.id || f._id,
            x: f.x / SCALE,
            y: f.y / SCALE,
            width: f.width ? f.width / SCALE : undefined,
            height: f.height ? f.height / SCALE : undefined,
            fontSize: f.fontSize ? f.fontSize / SCALE : undefined,
        }));
    }, [initialData]);

    useEffect(() => {
        if (initialData) {
            setFields(processedFields);
            setLayoutName(initialData.name || "");
            setBgUrl(initialData.backgroundUrl || "");
        }
    }, [initialData, processedFields]);

    const selectedField = fields.find((f) => f.id === selectedId);

    const updateField = (updated: FieldType) => {
        setFields((current) =>
            current.map((f) => f.id === updated.id ? updated : f)
        );
    };

    const handleDeleteField = () => {
        if (!selectedId) return;

        setFields((current) =>
            current.filter((f) => f.id !== selectedId)
        );

        setSelectedId(null);
    };

    const handleAddField = (fieldItem: any) => {
        const exists = fields.find((f) => f.key === fieldItem.key);
        if (exists) return;

        setFields((current) => [
            ...current,
            {
                id: crypto.randomUUID(),
                key: fieldItem.key,
                type: fieldItem.type,
                x: BUILDER_SIZE / 2 - 100,
                y: BUILDER_SIZE / 2,
                fontSize: 24,
                color: "#000",
                width: fieldItem.type === "image" ? 120 : 200,
                height: fieldItem.type === "image" ? 80 : undefined,
            },
        ]);
    };

    const handleSave = async () => {
        setError("");
        setSuccess("");

        if (!layoutName.trim()) {
            setError("Please enter a layout name.");
            return;
        }

        if (fields.length === 0) {
            setError("Please add at least one field to your layout.");
            return;
        }

        const scaledFields = fields.map((f) => ({
            ...f,
            x: f.x * SCALE,
            y: f.y * SCALE,
            width: f.width ? f.width * SCALE : undefined,
            height: f.height ? f.height * SCALE : undefined,
            fontSize: f.fontSize ? f.fontSize * SCALE : undefined,
        }));

        const payload = {
            name: layoutName.trim(),
            width: REAL_SIZE,
            height: REAL_SIZE,
            backgroundUrl: bgUrl,
            fields: scaledFields,
        };

        try {
            setSaving(true);

            await onSave(payload);

            setSuccess("Layout saved successfully.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to save layout. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

    const labelClass =
        "mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500";

    return (
        <div className="flex min-h-full flex-col bg-slate-50">

            {/* Builder toolbar */}
            <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <Link
                        href="/admin/layouts"
                        className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-indigo-600"
                        aria-label="Back to layouts"
                    >
                        <ArrowLeftIcon className="h-5 w-5" />
                    </Link>

                    <div className="min-w-0">
                        <p className="text-xs font-medium text-indigo-600">
                            Design Management
                        </p>
                        <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
                            {initialData ? "Edit Layout" : "Create Layout"}
                        </h1>
                    </div>
                </div>

                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <CheckIcon className="h-5 w-5" />
                    {saving ? "Saving..." : "Save Layout"}
                </button>
            </header>

            {/* Feedback */}
            {(error || success) && (
                <div className="px-4 pt-4 sm:px-6">
                    {error && (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                            {success}
                        </div>
                    )}
                </div>
            )}

            {/* Builder workspace */}
            <div className="flex flex-1 flex-col gap-4 p-4 lg:flex-row lg:items-stretch sm:p-6">

                {/* LEFT PANEL */}
                <aside className="w-full shrink-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:w-64">
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <RectangleStackIcon className="h-5 w-5 text-indigo-600" />
                            <h2 className="font-bold text-slate-900">
                                Layout Settings
                            </h2>
                        </div>

                        <label className={labelClass}>Layout Name</label>
                        <input
                            value={layoutName}
                            onChange={(e) => setLayoutName(e.target.value)}
                            placeholder="Enter layout name"
                            className={inputClass}
                        />

                        <label className={`${labelClass} mt-4`}>
                            Background URL
                        </label>
                        <input
                            value={bgUrl}
                            onChange={(e) => setBgUrl(e.target.value)}
                            placeholder="Paste image URL"
                            className={inputClass}
                        />
                    </div>

                    <div className="border-t border-slate-100 pt-5">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-900">
                                Field Library
                            </h3>
                            <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-600">
                                {fields.length} added
                            </span>
                        </div>

                        <p className="mb-4 text-xs text-slate-500">
                            Select a field to add it to your canvas.
                        </p>

                        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                            {FIELD_LIBRARY.map((item) => {
                                const added = fields.some(
                                    (f) => f.key === item.key
                                );

                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        disabled={added}
                                        onClick={() => handleAddField(item)}
                                        className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                                    >
                                        <span>{item.label}</span>
                                        {added ? (
                                            <CheckIcon className="h-4 w-4 text-emerald-500" />
                                        ) : (
                                            <PlusIcon className="h-4 w-4" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                            <PhotoIcon className="h-4 w-4" />
                            Canvas dimensions
                        </div>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                            1080 × 1080 px
                        </p>
                    </div>
                </aside>

                {/* CENTER CANVAS */}
                <section className="flex min-h-[580px] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
                        <div>
                            <h2 className="font-bold text-slate-900">
                                Canvas Workspace
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Select and position fields on your design.
                            </p>
                        </div>

                        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                            540 × 540
                        </span>
                    </div>

                    <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 sm:p-6">
                        <div className="shrink-0 overflow-hidden rounded-lg bg-white shadow-xl">
                            <Canvas
                                fields={fields}
                                setFields={setFields}
                                selectedId={selectedId}
                                setSelectedId={setSelectedId}
                                bgUrl={bgUrl}
                                width={BUILDER_SIZE}
                                height={BUILDER_SIZE}
                            />
                        </div>
                    </div>
                </section>

                {/* RIGHT PANEL */}
                <aside className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:w-64">
                    <div className="mb-5 flex items-center gap-2">
                        <Squares2X2Icon className="h-5 w-5 text-indigo-600" />
                        <h2 className="font-bold text-slate-900">
                            Field Properties
                        </h2>
                    </div>

                    {selectedField ? (
                        <div className="space-y-4">
                            <div className="rounded-xl bg-indigo-50 p-3">
                                <p className="text-xs font-medium text-indigo-500">
                                    Selected Field
                                </p>
                                <p className="mt-1 font-bold text-indigo-900">
                                    {selectedField.key}
                                </p>
                            </div>

                            {selectedField.type === "text" && (
                                <>
                                    <div>
                                        <label className={labelClass}>
                                            Font Size
                                        </label>
                                        <input
                                            type="number"
                                            min="1"
                                            value={selectedField.fontSize || 24}
                                            onChange={(e) =>
                                                updateField({
                                                    ...selectedField,
                                                    fontSize: Math.max(1, +e.target.value),
                                                })
                                            }
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Text Color
                                        </label>
                                        <input
                                            type="color"
                                            value={selectedField.color || "#000000"}
                                            onChange={(e) =>
                                                updateField({
                                                    ...selectedField,
                                                    color: e.target.value,
                                                })
                                            }
                                            className="h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
                                        />
                                    </div>
                                </>
                            )}

                            <div>
                                <label className={labelClass}>Width</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={selectedField.width || 100}
                                    onChange={(e) =>
                                        updateField({
                                            ...selectedField,
                                            width: Math.max(1, +e.target.value),
                                        })
                                    }
                                    className={inputClass}
                                />
                            </div>

                            {selectedField.type === "image" && (
                                <div>
                                    <label className={labelClass}>Height</label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={selectedField.height || 100}
                                        onChange={(e) =>
                                            updateField({
                                                ...selectedField,
                                                height: Math.max(1, +e.target.value),
                                            })
                                        }
                                        className={inputClass}
                                    />
                                </div>
                            )}

                            <button
                                onClick={handleDeleteField}
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                            >
                                <TrashIcon className="h-4 w-4" />
                                Remove Field
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center">
                            <Squares2X2Icon className="mx-auto h-9 w-9 text-slate-300" />
                            <p className="mt-3 text-sm font-semibold text-slate-700">
                                No field selected
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                Select a field on the canvas to edit its properties.
                            </p>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}
