
'use client';

import { useEffect, useRef } from "react";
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
    const dragRef = useRef({
        active: false,
        offsetX: 0,
        offsetY: 0,
        canvasLeft: 0,
        canvasTop: 0,
    });

    const fieldRef = useRef(field);
    const updateFieldRef = useRef(updateField);

    // Keep latest values available during dragging
    fieldRef.current = field;
    updateFieldRef.current = updateField;

    const handleMouseDown = (
        e: React.MouseEvent<HTMLDivElement>
    ) => {
        e.preventDefault();

        const canvas = e.currentTarget.parentElement;

        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();

        dragRef.current = {
            active: true,

            // Preserve the exact point where user grabbed the field
            offsetX: e.clientX - rect.left - field.x,
            offsetY: e.clientY - rect.top - field.y,

            canvasLeft: rect.left,
            canvasTop: rect.top,
        };

        onSelect();
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!dragRef.current.active) return;

            const newX =
                e.clientX -
                dragRef.current.canvasLeft -
                dragRef.current.offsetX;

            const newY =
                e.clientY -
                dragRef.current.canvasTop -
                dragRef.current.offsetY;

            updateFieldRef.current({
                ...fieldRef.current,
                x: Math.max(0, newX),
                y: Math.max(0, newY),
            });
        };

        const handleMouseUp = () => {
            dragRef.current.active = false;
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);

    return (
        <div
            onMouseDown={handleMouseDown}
            className={`absolute cursor-move ${
                isSelected
                    ? "border border-blue-500"
                    : "border border-transparent hover:border-blue-300"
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
