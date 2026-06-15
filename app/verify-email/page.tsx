"use client";

import { useEffect, useState } from "react";

export default function VerifyEmailPage() {
    const [message, setMessage] = useState("Verifying...");

    useEffect(() => {
        const verifyEmail = async () => {
            const params = new URLSearchParams(window.location.search);
            const token = params.get("token");

            if (!token) {
                setMessage("Invalid verification link ❌");
                return;
            }

            try {
                const res = await fetch("/api/auth/verify", {
                    method: "POST",
                    body: JSON.stringify({ token }),
                });

                const data = await res.json();

                if (res.ok) {
                    setMessage("Email verified successfully 🎉");
                    setTimeout(() => {
                        window.location.href = "/login";
                    }, 2000);
                } else {
                    setMessage(data.error || "Verification failed");
                }
            } catch (error) {
                setMessage("Something went wrong ❌");
            }
        };

        verifyEmail();
    }, []);

    return (
        <div className="flex items-center justify-center h-screen text-white bg-[#0F172A]">
            <h1 className="text-xl">{message}</h1>
        </div>
    );
}