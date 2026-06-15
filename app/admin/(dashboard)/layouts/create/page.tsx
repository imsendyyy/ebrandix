// 'use client';

// import Canvas from "@/app/components/builder/Canvas";
// import { FieldType } from "@/app/components/builder/types";
// import { FIELD_LIBRARY } from "@/app/components/builder/fieldLibrary";
// import { useState } from "react";

// export default function CreateLayoutPage() {
//     const [fields, setFields] = useState<FieldType[]>([]);
//     const [selectedId, setSelectedId] = useState<string | null>(null);
//     const [layoutName, setLayoutName] = useState("");
//     const [bgUrl, setBgUrl] = useState("");
//     const selectedField = fields.find(f => f.id === selectedId);

//     const updateField = (updated: FieldType) => {
//         setFields(fields.map(f => f.id === updated.id ? updated : f));
//     };

//     const handleAddField = (fieldItem: any) => {
//         // ❌ prevent duplicate
//         const exists = fields.find((f) => f.key === fieldItem.key);
//         if (exists) return alert("Field already added ❌");

//         setFields([
//             ...fields,
//             {
//                 id: crypto.randomUUID(),
//                 key: fieldItem.key,
//                 type: fieldItem.type,
//                 x: 100,
//                 y: 100,
//                 fontSize: 12,
//                 color: "#000",
//                 width: fieldItem.type === "image" ? 120 : undefined,
//                 height: fieldItem.type === "image" ? 60 : undefined,
//             },
//         ]);
//     };

//     const handleSave = async () => {
//         const payload = {
//             name: layoutName,
//             width: 1080,
//             height: 1080,
//             backgroundUrl: bgUrl,
//             fields,
//         };

//         const res = await fetch("/api/admin/layouts", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify(payload),
//         });

//         console.log(res)
//     };

//     const handleDeleteField = () => {
//         if (!selectedId) return;

//         const confirmDelete = confirm("Are you sure you want to delete this field?");
//         if (!confirmDelete) return;

//         setFields(fields.filter(f => f.id !== selectedId));
//         setSelectedId(null);
//     };

//     return (
//         <div className="h-screen flex bg-gray-100">

//             {/* 🔵 LEFT PANEL */}
//             <div className="w-72 bg-gray-700 shadow-md p-4 flex flex-col gap-4">
//                 <h2 className="text-lg font-semibold">Layout Builder</h2>

//                 <input
//                     type="text"
//                     placeholder="Layout name"
//                     value={layoutName}
//                     onChange={(e) => setLayoutName(e.target.value)}
//                     className="border rounded px-3 py-2 text-sm"
//                 />

//                 <div className="space-y-2">
//                     <p className="text-sm font-medium">Add Fields</p>

//                     {FIELD_LIBRARY.map((item) => {
//                         const isAdded = fields.some((f) => f.key === item.key);

//                         return (
//                             <button
//                                 key={item.key}
//                                 disabled={isAdded}
//                                 onClick={() => handleAddField(item)}
//                                 className={`w-full text-left px-3 py-2 rounded text-sm border 
//                   ${isAdded ? "bg-gray-900 cursor-not-allowed" : "hover:bg-gray-900 cursor-pointer"}`}
//                             >
//                                 {item.label} {item.type === "image" && "🖼"}
//                             </button>
//                         );
//                     })}
//                 </div>

//                 <input
//                     type="text"
//                     placeholder="Background Image URL"
//                     value={bgUrl}
//                     onChange={(e) => setBgUrl(e.target.value)}
//                     className="border rounded px-3 py-2 text-sm"
//                 />

//                 <button
//                     onClick={handleSave}
//                     className="bg-green-500 hover:bg-green-600 text-white py-2 rounded text-sm mt-auto"
//                 >
//                     💾 Save Layout
//                 </button>
//             </div>

//             {/* 🟡 CANVAS */}
//             <div className="flex-1 flex items-center justify-center">
//                 <div className="bg-white shadow-lg p-4 rounded">
//                     <Canvas
//                         fields={fields}
//                         setFields={setFields}
//                         selectedId={selectedId}
//                         setSelectedId={setSelectedId}
//                         bgUrl={bgUrl}
//                     />
//                 </div>

//             </div>
//             {/* 🔴 RIGHT PANEL */}
//             {selectedField && (
//                 <div className="w-72 bg-white text-gray-600 shadow-md p-4 flex flex-col gap-4">
//                     <h3 className="font-semibold text-lg">Edit Field</h3>

//                     <p className="text-sm text-gray-500">{selectedField.key}</p>

//                     {/* Font Size */}
//                     {selectedField.type === "text" && (
//                         <div>
//                             <label className="text-sm">Font Size</label>
//                             <input
//                                 type="number"
//                                 value={selectedField.fontSize}
//                                 onChange={(e) =>
//                                     updateField({
//                                         ...selectedField,
//                                         fontSize: Number(e.target.value),
//                                     })
//                                 }
//                                 className="w-full  border px-2 py-1 mt-1"
//                             />
//                         </div>
//                     )}

//                     {/* Width */}
//                     <div>
//                         <label className="text-sm">Width</label>
//                         <input
//                             type="number"
//                             value={selectedField.width || 100}
//                             onChange={(e) =>
//                                 updateField({
//                                     ...selectedField,
//                                     width: Number(e.target.value),
//                                 })
//                             }
//                             className="w-full border px-2 py-1 mt-1"
//                         />
//                     </div>

//                     {/* Height (only image) */}
//                     {selectedField.type === "image" && (
//                         <div>
//                             <label className="text-sm">Height</label>
//                             <input
//                                 type="number"
//                                 value={selectedField.height || 100}
//                                 onChange={(e) =>
//                                     updateField({
//                                         ...selectedField,
//                                         height: Number(e.target.value),
//                                     })
//                                 }
//                                 className="w-full border px-2 py-1 mt-1"
//                             />
//                         </div>
//                     )}

//                     {/* Color */}
//                     {selectedField.type === "text" && (
//                         <div>
//                             <label className="text-sm">Color</label>
//                             <input
//                                 type="color"
//                                 value={selectedField.color}
//                                 onChange={(e) =>
//                                     updateField({
//                                         ...selectedField,
//                                         color: e.target.value,
//                                     })
//                                 }
//                                 className="w-full mt-1"
//                             />
//                         </div>
//                     )}

//                     <button
//                         onClick={handleDeleteField}
//                         className="bg-red-500 hover:bg-red-600 text-white py-2 rounded text-sm mt-4"
//                     >
//                         🗑 Delete Field
//                     </button>
//                 </div>
//             )}
//         </div>
//     );
// }


'use client';

import LayoutBuilder from "@/app/components/builder/LayoutBuilder";
import AdminLayout from "@/app/components/layout/AdminLayout";


export default function CreatePage() {
  const handleSave = async (data: any) => {
    await fetch("/api/admin/layouts", {
      method: "POST",
      body: JSON.stringify(data),
    });

    alert("Created ✅");
  };

  return (
    <AdminLayout>

        <LayoutBuilder onSave={handleSave} />
    </AdminLayout>
);
}