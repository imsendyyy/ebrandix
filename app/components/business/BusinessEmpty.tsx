
"use client";

import { useState } from "react";
import Modal from "../ui/Modal";
import BusinessForm from "./BusinessForm";

export default function BusinessEmpty({
  onBusinessCreated,
}: {
  onBusinessCreated?: () => void;
}) {
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
    onBusinessCreated?.();
  };

  return (
    <>
      <div className="flex min-h-[55vh] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
          <svg
            className="h-8 w-8 text-indigo-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M3 21h18M5 21V7l8-4 6 4v14M9 21v-7h6v7M9 9h.01M15 9h.01" />
          </svg>
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Add your business details
        </h2>

        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
          Add your business name, logo and contact details once.
          We'll automatically add them to your social media posts.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Add my business
        </button>

        <p className="mt-3 text-xs text-slate-400">
          You only need to add these details once.
        </p>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <BusinessForm onSuccess={handleSuccess} />
      </Modal>
    </>
  );
}
