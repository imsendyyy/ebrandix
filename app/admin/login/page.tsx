'use client'

import { useState } from "react";
import { motion } from "framer-motion";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const res = await fetch("/api/admin/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
        });

        console.log(res)
        // if (res.ok) {
        //     window.location.href = "/admin/dashboard";
        // } else {
        //     alert("Login failed");
        // }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-black relative overflow-hidden">

            {/* Glow Background */}
            <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[150px] opacity-30 rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 bg-white/10 backdrop-blur-xl p-8 rounded-2xl w-96 border border-white/20"
            >
                <h1 className="text-2xl text-white mb-6 text-center font-semibold">
                    Ebrandix Admin
                </h1>

                <input
                    name="email"
                    className="w-full px-4 py-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    name="password"
                    type="password"
                    className="w-full px-4 py-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-white text-black p-3 rounded-lg font-medium hover:opacity-90 transition"
                >
                    Login
                </button>
            </motion.div>
        </div>
    );
}