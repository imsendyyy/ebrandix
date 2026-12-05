
'use client';

import Field from "./Field";

export default function Canvas({
    fields,
    setFields,
    selectedId,
    setSelectedId,
    bgUrl,
    width = 540,
    height = 540,
}: any) {
    return (
        <div className="flex justify-center w-full">
            <div
                className="relative bg-white border"
                style={{
                    width,
                    height,
                    backgroundImage: `url(${bgUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {fields.map((field: any) => (
                    <Field
                        key={field.id}
                        field={field}
                        isSelected={selectedId === field.id}
                        onSelect={() => setSelectedId(field.id)}
                        updateField={(updated: any) => {
                            setFields((current: any[]) =>
                                current.map((f) =>
                                    f.id === updated.id ? updated : f
                                )
                            );
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
