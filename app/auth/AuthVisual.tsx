"use client";

import { motion } from "framer-motion";

export default function AuthVisual() {
    return (
        <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-indigo-600/20 to-blue-900/40 blur-3xl" />

            <div className="absolute top-20 left-16 text-sm opacity-70 animate-pulse">
                Generating posts in seconds
            </div>

            <div className="absolute bottom-20 right-16 text-sm opacity-70 animate-pulse">
                Your brand, automated
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 w-[380px] shadow-2xl"
            >
                <div className="space-y-3">
                    <div className="h-4 w-2/3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded animate-pulse" />
                    <div className="h-3 w-full bg-white/10 rounded" />
                    <div className="h-3 w-5/6 bg-white/10 rounded" />
                    <div className="h-3 w-2/3 bg-white/10 rounded" />
                </div>

                <div className="mt-6 flex gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                </div>
            </motion.div>
        </div>
    );
}