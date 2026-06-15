'use client';

import Field from "./Field";



export default function Canvas({
    fields,
    setFields,
    selectedId,
    setSelectedId,
    bgUrl
}: any) {
    return (
        <div className="flex justify-center w-full">
            <div
                className="relative bg-white border"
                style={{
                    width: 500,
                    height: 500,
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
                            setFields(
                                fields.map((f: any) =>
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