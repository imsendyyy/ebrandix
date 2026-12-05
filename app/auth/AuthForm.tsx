"use client";

import { useState, forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, signupSchema } from "@/lib/validators/auth";
import { z } from "zod";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";

type LoginForm = z.infer<typeof loginSchema>;
type SignupForm = z.infer<typeof signupSchema>;

export default function AuthForm() {
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const loginForm = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    });

    const signupForm = useForm<SignupForm>({
        resolver: zodResolver(signupSchema),
    });

    /* LOGIN HANDLER */

    const onLogin = async (data: LoginForm) => {
        try {
            setLoading(true);

            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.error);
                return;
            }

            router.push("/dashboard");

        } catch (err) {
            console.error(err);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    /* SIGNUP HANDLER */

    const onSignup = async (data: SignupForm) => {
        try {
            setLoading(true);

            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.error);
                return;
            }

            alert("Account created! Please check your email to verify.");

            setMode("login");
            signupForm.reset();

        } catch (err) {
            console.error(err);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-md rounded-2xl border border-[#EEE8F4] bg-white p-6 shadow-[0_12px_45px_rgba(35,20,60,0.06)] sm:p-8"
        >
            {/* HEADER */}

            <div className="mb-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7536C9]">
                    Welcome to Ebrandix
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-[#191326] sm:text-3xl">
                    {mode === "login"
                        ? "Welcome back!"
                        : "Create your account"}
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    {mode === "login"
                        ? "Sign in to continue creating beautiful posts for your business."
                        : "Join Ebrandix and make your business stand out."}
                </p>
            </div>

            {/* MODE SWITCH */}

            <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F6F3F9] p-1">
                <button
                    type="button"
                    onClick={() => setMode("login")}
                    className={`rounded-lg py-2.5 text-sm font-semibold transition-all ${
                        mode === "login"
                            ? "bg-white text-[#7536C9] shadow-sm"
                            : "text-gray-500 hover:text-gray-800"
                    }`}
                >
                    Sign In
                </button>

                <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className={`rounded-lg py-2.5 text-sm font-semibold transition-all ${
                        mode === "signup"
                            ? "bg-white text-[#7536C9] shadow-sm"
                            : "text-gray-500 hover:text-gray-800"
                    }`}
                >
                    Create Account
                </button>
            </div>

            {/* LOGIN FORM */}

            {mode === "login" && (
                <form
                    onSubmit={loginForm.handleSubmit(onLogin)}
                    className="space-y-5"
                >
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        icon={<Mail size={18} />}
                        autoComplete="email"
                        error={loginForm.formState.errors.email?.message}
                        {...loginForm.register("email")}
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        icon={<LockKeyhole size={18} />}
                        autoComplete="current-password"
                        error={loginForm.formState.errors.password?.message}
                        {...loginForm.register("password")}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7536C9] py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition-all hover:-translate-y-0.5 hover:bg-[#6028B1] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <LoaderCircle size={18} className="animate-spin" />
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={17} />
                            </>
                        )}
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        New to Ebrandix?{" "}
                        <button
                            type="button"
                            onClick={() => setMode("signup")}
                            className="font-semibold text-[#7536C9] hover:underline"
                        >
                            Create an account
                        </button>
                    </p>
                </form>
            )}

            {/* SIGNUP FORM */}

            {mode === "signup" && (
                <form
                    onSubmit={signupForm.handleSubmit(onSignup)}
                    className="space-y-5"
                >
                    <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        icon={<UserRound size={18} />}
                        autoComplete="name"
                        error={signupForm.formState.errors.name?.message}
                        {...signupForm.register("name")}
                    />

                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        icon={<Mail size={18} />}
                        autoComplete="email"
                        error={signupForm.formState.errors.email?.message}
                        {...signupForm.register("email")}
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        icon={<LockKeyhole size={18} />}
                        autoComplete="new-password"
                        error={signupForm.formState.errors.password?.message}
                        {...signupForm.register("password")}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7536C9] py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition-all hover:-translate-y-0.5 hover:bg-[#6028B1] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <LoaderCircle size={18} className="animate-spin" />
                                Creating account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <ArrowRight size={17} />
                            </>
                        )}
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => setMode("login")}
                            className="font-semibold text-[#7536C9] hover:underline"
                        >
                            Sign in
                        </button>
                    </p>
                </form>
            )}

            {/* FOOTER */}

            <div className="mt-7 border-t border-[#F0ECF4] pt-5 text-center">
                <p className="text-xs leading-5 text-gray-400">
                    By continuing, you agree to use Ebrandix responsibly
                    for your business.
                </p>
            </div>
        </motion.div>
    );
}

/* REUSABLE INPUT */

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
    icon?: React.ReactNode;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, icon, ...props }, ref) => (
        <div>
            <label className="mb-2 block text-sm font-medium text-[#30243E]">
                {label}
            </label>

            <div
                className={`flex items-center rounded-xl border bg-white transition-all ${
                    error
                        ? "border-red-400"
                        : "border-[#E9E3EF] focus-within:border-[#A77ADC] focus-within:ring-4 focus-within:ring-purple-50"
                }`}
            >
                <span className="pl-4 text-gray-400">
                    {icon}
                </span>

                <input
                    ref={ref}
                    {...props}
                    className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm text-[#211A2E] outline-none placeholder:text-gray-400"
                />
            </div>

            {error && (
                <p className="mt-1.5 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    )
);

Input.displayName = "Input";