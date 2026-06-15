'use client'

import { useState } from "react";
import Modal from "../ui/Modal";
import BusinessForm from "./BusinessForm";

export default function BusinessEmpty() {
    const [open, setOpen] = useState(false);
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">

            <h2 className="text-2xl font-semibold mb-2">
                No Business Found
            </h2>

            <p className="text-white/60 mb-6 max-w-sm">
                You haven’t added your business details yet. Create one to start generating posts.
            </p>

            <button
                onClick={() => setOpen(true)}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90">
                Register Business
            </button>

            <Modal isOpen={open} onClose={() => setOpen(false)}>
                <BusinessForm onSuccess={() => setOpen(false)} />
            </Modal>

        </div>
    );
}