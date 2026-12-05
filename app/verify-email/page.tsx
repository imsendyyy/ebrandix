"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    CheckCircle2,
    XCircle,
    LoaderCircle,
    ArrowRight,
    MailCheck,
} from "lucide-react";

type Status = "verifying" | "success" | "error";

export default function VerifyEmailPage() {
    const [status, setStatus] = useState<Status>("verifying");
    const [message, setMessage] = useState("Please wait while we verify your email.");

    useEffect(() => {
        let redirectTimer: ReturnType<typeof setTimeout> | undefined;

        const verifyEmail = async () => {
            const params = new URLSearchParams(window.location.search);
            const token = params.get("token");

            if (!token) {
                setStatus("error");
                setMessage("This verification link is invalid or missing.");
                return;
            }

            try {
                const res = await fetch("/api/auth/verify", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ token }),
                });

                const data = await res.json();

                if (res.ok) {
                    setStatus("success");
                    setMessage("Your email address has been verified successfully!");

                    redirectTimer = setTimeout(() => {
                        window.location.href = "/auth";
                    }, 2500);
                } else {
                    setStatus("error");
                    setMessage(
                        data.error || "Verification failed. Please try again."
                    );
                }
            } catch (error) {
                console.error("Email verification error:", error);
                setStatus("error");
                setMessage("Something went wrong. Please try again later.");
            }
        };

        verifyEmail();

        return () => {
            if (redirectTimer) clearTimeout(redirectTimer);
        };
    }, []);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F7F4FB] px-5 py-10">

            <div className="w-full max-w-md rounded-3xl border border-[#EEE8F4] bg-white p-7 text-center shadow-[0_12px_45px_rgba(35,20,60,0.06)] sm:p-10">

                {/* Logo */}

                <Link href="/" className="mb-10 inline-flex">
                    <Image
                        src="/Ebrandix-logo-light.png"
                        alt="Ebrandix"
                        width={160}
                        height={48}
                        priority
                        className="h-auto w-36 object-contain"
                    />
                </Link>

                {/* Status Icon */}

                <div className="mb-6 flex justify-center">
                    {status === "verifying" && (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-50 text-[#7536C9]">
                            <LoaderCircle
                                size={38}
                                strokeWidth={1.8}
                                className="animate-spin"
                            />
                        </div>
                    )}

                    {status === "success" && (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                            <CheckCircle2 size={42} strokeWidth={1.8} />
                        </div>
                    )}

                    {status === "error" && (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500">
                            <XCircle size={42} strokeWidth={1.8} />
                        </div>
                    )}
                </div>

                {/* Heading */}

                <h1 className="text-2xl font-bold tracking-tight text-[#191326] sm:text-3xl">
                    {status === "verifying" && "Verifying your email"}
                    {status === "success" && "Email verified!"}
                    {status === "error" && "Verification failed"}
                </h1>

                {/* Message */}

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
                    {message}
                </p>

                {/* Success */}

                {status === "success" && (
                    <div className="mt-7 rounded-xl bg-green-50 px-4 py-3">
                        <p className="flex items-center justify-center gap-2 text-sm font-medium text-green-700">
                            <MailCheck size={17} />
                            Your account is ready to use.
                        </p>
                        <p className="mt-2 text-xs text-green-600">
                            Redirecting you to login...
                        </p>
                    </div>
                )}

                {/* Error */}

                {status === "error" && (
                    <Link
                        href="/auth"
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#7536C9] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6028B1]"
                    >
                        Go to Login
                        <ArrowRight size={17} />
                    </Link>
                )}

                {/* Verifying */}

                {status === "verifying" && (
                    <p className="mt-7 text-xs text-gray-400">
                        Please don't close this page.
                    </p>
                )}

                {/* Footer */}

                <div className="mt-9 border-t border-[#F0ECF4] pt-5">
                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} Ebrandix. All rights reserved.
                    </p>
                </div>

            </div>
        </main>
    );
}