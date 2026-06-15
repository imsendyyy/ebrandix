"use client";

import { useEffect, useState } from "react";

type Template = {
  _id: string;
  name: string;
  backgroundUrl: string;
  category?: string;
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filtered, setFiltered] = useState<Template[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const [preview, setPreview] = useState<string | null>(null);

  const categories = ["All", "Festival", "Offer", "Business", "Social"];

  /* FETCH TEMPLATES */
  useEffect(() => {
    const fetchTemplates = async () => {
      const res = await fetch("/api/templates");
      const data = await res.json();

      setTemplates(data);
      setFiltered(data);
      setLoading(false);
    };

    fetchTemplates();
  }, []);

  /* FILTER LOGIC */
  useEffect(() => {
    let data = templates;

    if (category !== "All") {
      data = data.filter((t) => t.category === category);
    }

    if (search) {
      data = data.filter((t) =>
        t.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(data);
  }, [search, category, templates]);

  /* GENERATE */
  const handleGenerate = async (templateId: string) => {
    try {
      setGeneratingId(templateId);

      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({ templateId }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      setPreview(data.imageUrl); // 🔥 open modal

    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingId(null);
    }
  };

  /* DOWNLOAD */
  const handleDownload = async () => {
    if (!preview) return;

    const res = await fetch(preview);
    const blob = await res.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ebrandix-post.png";
    a.click();
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        
        {/* SEARCH */}
        <input
          placeholder="Search templates..."
          className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 w-full md:w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* CATEGORY */}
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1 rounded-full text-sm ${
                category === c
                  ? "bg-purple-600"
                  : "bg-white/5 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="h-48 bg-white/5 animate-pulse rounded-xl"
              />
            ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-white/50">No templates found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {filtered.map((t) => (
            <div
              key={t._id}
              className="relative group rounded-xl overflow-hidden border border-white/10"
            >
              <img
                src={t.backgroundUrl}
                className="w-full h-auto object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <button
                  onClick={() => handleGenerate(t._id)}
                  className="px-4 py-2 bg-purple-600 rounded-lg"
                >
                  {generatingId === t._id
                    ? "Generating..."
                    : "Generate Post"}
                </button>
              </div>

              {/* INFO */}
              <div className="p-2 text-sm">
                <p>{t.name}</p>
                <p className="text-xs text-white/50">{t.category}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {preview && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#0B0F1A] p-4 rounded-xl max-w-md w-full space-y-4">

            <img src={preview} className="w-full rounded-lg" />

            <div className="flex gap-3">
              <button
                onClick={handleDownload}
                className="flex-1 py-2 bg-green-600 rounded-lg"
              >
                Download
              </button>

              <button
                onClick={() => setPreview(null)}
                className="flex-1 py-2 bg-white/10 rounded-lg"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}