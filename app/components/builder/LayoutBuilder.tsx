'use client';

import Canvas from "./Canvas";
import { FieldType } from "./types";
import { FIELD_LIBRARY } from "./fieldLibrary";
import { useState, useEffect, useMemo } from "react";

/* 🔥 SCALE CONFIG */
const BUILDER_SIZE = 540;   // 👈 MUST match your Canvas UI size
const REAL_SIZE = 1080;
const SCALE = REAL_SIZE / BUILDER_SIZE;

export default function LayoutBuilder({
  initialData,
  onSave,
}: {
  initialData?: any;
  onSave: (data: any) => void;
}) {
  const [fields, setFields] = useState<FieldType[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [layoutName, setLayoutName] = useState("");
  const [bgUrl, setBgUrl] = useState("");

const processedFields = useMemo(() => {
  if (!initialData) return [];

  return (initialData.fields || []).map((f: any) => ({
    ...f,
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
}, [processedFields]);

  const selectedField = fields.find(f => f.id === selectedId);

  const updateField = (updated: FieldType) => {
    setFields(fields.map(f => f.id === updated.id ? updated : f));
  };

  const handleDeleteField = () => {
    if (!selectedId) return;
    setFields(fields.filter(f => f.id !== selectedId));
    setSelectedId(null);
  };

  /* ================= ADD FIELD ================= */
  const handleAddField = (fieldItem: any) => {
    const exists = fields.find(f => f.key === fieldItem.key);
    if (exists) return;

    setFields([
      ...fields,
      {
        id: crypto.randomUUID(),
        key: fieldItem.key,
        type: fieldItem.type,

        // 👉 Center placement
        x: BUILDER_SIZE / 2 - 100,
        y: BUILDER_SIZE / 2,

        fontSize: 24,
        color: "#000",

        width: fieldItem.type === "image" ? 120 : 200,
        height: fieldItem.type === "image" ? 80 : undefined,
      },
    ]);
  };

  /* ================= SAVE (SCALE UP) ================= */
  const handleSave = () => {
    const scaledFields = fields.map((f) => ({
      ...f,
      x: f.x * SCALE,
      y: f.y * SCALE,
      width: f.width ? f.width * SCALE : undefined,
      height: f.height ? f.height * SCALE : undefined,
      fontSize: f.fontSize ? f.fontSize * SCALE : undefined,
    }));

    onSave({
      name: layoutName,
      width: REAL_SIZE,
      height: REAL_SIZE,
      backgroundUrl: bgUrl,
      fields: scaledFields,
    });
  };

  return (
    <div className="h-screen flex">

      {/* LEFT PANEL */}
      <div className="w-72 bg-gray-100 text-white p-4 flex flex-col gap-3">
        <input
          value={layoutName}
          onChange={(e) => setLayoutName(e.target.value)}
          placeholder="Layout name"
          className="px-2 py-1 text-black border"
        />

        <input
          value={bgUrl}
          onChange={(e) => setBgUrl(e.target.value)}
          placeholder="Background URL"
          className="px-2 py-1 text-black border"
        />

        {FIELD_LIBRARY.map((item) => {
          const added = fields.some(f => f.key === item.key);

          return (
            <button
              key={item.key}
              disabled={added}
              onClick={() => handleAddField(item)}
              className="bg-gray-700 p-2 text-left disabled:opacity-50"
            >
              {item.label}
            </button>
          );
        })}

        <button onClick={handleSave} className="bg-green-500 p-2 mt-auto">
          Save
        </button>
      </div>

      {/* CANVAS */}
      <div className="flex-1 flex justify-center items-center bg-gray-200">
        <Canvas
          fields={fields}
          setFields={setFields}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          bgUrl={bgUrl}
          width={BUILDER_SIZE}   // 👈 IMPORTANT
          height={BUILDER_SIZE}  // 👈 IMPORTANT
        />
      </div>

      {/* RIGHT PANEL */}
      {selectedField && (
        <div className="w-72 bg-gray-100 text-gray-900 p-4">
          <p className="font-bold mb-2">{selectedField.key}</p>

          {selectedField.type === "text" && (
            <>
              <label>Font Size</label>
              <input
                type="number"
                value={selectedField.fontSize}
                onChange={(e) =>
                  updateField({ ...selectedField, fontSize: +e.target.value })
                }
                className="w-full mb-2"
              />

              <label>Color</label>
              <input
                type="color"
                value={selectedField.color}
                onChange={(e) =>
                  updateField({ ...selectedField, color: e.target.value })
                }
                className="w-full mb-2"
              />
            </>
          )}

          <label>Width</label>
          <input
            type="number"
            value={selectedField.width || 100}
            onChange={(e) =>
              updateField({ ...selectedField, width: +e.target.value })
            }
            className="w-full mb-2"
          />

          {selectedField.type === "image" && (
            <>
              <label>Height</label>
              <input
                type="number"
                value={selectedField.height || 100}
                onChange={(e) =>
                  updateField({ ...selectedField, height: +e.target.value })
                }
                className="w-full mb-2"
              />
            </>
          )}

          <button
            onClick={handleDeleteField}
            className="bg-red-500 text-white mt-2 p-2 w-full"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}