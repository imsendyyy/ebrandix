'use client';

import { useState, useEffect } from "react";
import { FieldType } from "./types";

export default function Field({
    field,
    isSelected,
    onSelect,
    updateField,
}: {
    field: FieldType;
    isSelected: boolean;
    onSelect: () => void;
    updateField: (f: FieldType) => void;
}) {
    const [dragging, setDragging] = useState(false);

    const handleMouseDown = () => {
        setDragging(true);
        onSelect();
    };

    const handleMouseUp = () => setDragging(false);

    const handleMouseMove = (e: MouseEvent) => {
        if (!dragging) return;

        updateField({
            ...field,
            x: e.clientX - 300,
            y: e.clientY - 150,
        });
    };

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    });

    return (
        <div
            onMouseDown={handleMouseDown}
            className={`absolute cursor-move ${isSelected ? "border border-blue-500" : " border border-blue-500"
                }`}
            style={{
                left: field.x,
                top: field.y,
            }}
        >
            {field.type === "text" && (
                <span
                    style={{
                        fontSize: field.fontSize,
                        color: field.color,
                        width: field.width,
                        display: "inline-block",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                    }}
                >
                    {field.key}
                </span>
            )}

            {field.type === "image" && (
                <div
                    className="flex items-center justify-center border bg-gray-200 text-xs"
                    style={{
                        width: field.width || 100,
                        height: field.height || 100,
                    }}
                >
                    LOGO
                </div>
            )}
        </div>
    );
}