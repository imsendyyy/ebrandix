
'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminLogin() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!email.trim() || !password) {
            setError("Please enter both email and password.");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password,
                }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok || data.success === false) {
                setError(data.message || data.error || "Invalid email or password.");
                return;
            }

            setSuccess("Login successful! Redirecting to dashboard...");

            // Redirect to the actual admin home page
            setTimeout(() => {
                router.replace("/admin");
            }, 700);

        } catch (err) {
            console.error("Admin login error:", err);
            setError("Unable to connect to server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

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

                <form onSubmit={handleLogin}>
                    <input
                        name="email"
                        type="email"
                        autoComplete="username"
                        required
                        value={email}
                        disabled={loading}
                        className="w-full px-4 py-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        disabled={loading}
                        className="w-full px-4 py-3 mb-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {/* Error Message */}
                    {error && (
                        <div
                            role="alert"
                            className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                        >
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div
                            role="status"
                            className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm"
                        >
                            {success}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-black p-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
