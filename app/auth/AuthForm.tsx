// /app/auth/AuthForm.tsx

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validators/auth";
import { signupSchema } from "@/lib/validators/auth";
import { z } from "zod";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type LoginForm = z.infer<typeof loginSchema>;
type SignupForm = z.infer<typeof signupSchema>;

export default function AuthForm() {
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    /* LOGIN FORM */
    const loginForm = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
    });
    const signupForm = useForm<SignupForm>({
        resolver: zodResolver(signupSchema),
    });
   


    /* HANDLERS */

    const onLogin = async (data: LoginForm) => {
        try {
            setLoading(true);

            const res = await fetch("/api/auth/login", {
                method: "POST",
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.error);
                return;
            }

            //  cookie already set by backend
            router.push("/dashboard");

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onSignup = async (data: any) => {
        try {
            setLoading(true);

            const res = await fetch("/api/auth/signup", {
                method: "POST",
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.error);
                return;
            }

            alert("Check your email to verify 📩");

            setMode("login");

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">

            {/* HEADER */}
            <h2 className="text-2xl font-semibold mb-6">
                {mode === "login" ? "Welcome back" : "Create account"}
            </h2>

            {/* LOGIN */}
            {mode === "login" && (
                <form
                    onSubmit={loginForm.handleSubmit(onLogin)}
                    className="space-y-4"
                >
                    <Input
                        placeholder="Email"
                        error={loginForm.formState.errors.email?.message}
                        {...loginForm.register("email")}
                    />

                    <Input
                        type="password"
                        placeholder="Password"
                        error={loginForm.formState.errors.password?.message}
                        {...loginForm.register("password")}
                    />

                    <button
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login to Ebrandix"}
                    </button>

                    <div className="flex justify-between text-sm text-gray-400">
                        <button type="button">Forgot password</button>
                        <button type="button" onClick={() => setMode("signup")}>
                            Sign up
                        </button>
                    </div>
                </form>
            )}

            {/* SIGNUP */}
            {mode === "signup" && (
                <form
                    onSubmit={signupForm.handleSubmit(onSignup)}
                    className="space-y-4"
                >
                    <Input
                        placeholder="Full Name"
                        error={signupForm.formState.errors.name?.message}
                        {...signupForm.register("name")}
                    />

                    <Input
                        placeholder="Email"
                        error={signupForm.formState.errors.email?.message}
                        {...signupForm.register("email")}
                    />

                    <Input
                        type="password"
                        placeholder="Password"
                        error={signupForm.formState.errors.password?.message}
                        {...signupForm.register("password")}
                    />

                    <button
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-700"
                    >
                        {loading ? "Creating..." : "Create Account"}
                    </button>

                    <p className="text-sm text-gray-400 text-center">
                        Already have an account?{" "}
                        <button onClick={() => setMode("login")}>
                            Login
                        </button>
                    </p>
                </form>
            )}
        </div>
    );
}

/* INPUT COMPONENT */

import { forwardRef } from "react";



const Input = forwardRef<HTMLInputElement, any>(
    ({ error, ...props }, ref) => (
        <div>
            <input
                ref={ref}
                {...props}
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${error ? "border-red-500" : "border-white/10"
                    } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            />
            {error && (
                <p className="text-red-400 text-xs mt-1">{error}</p>
            )}
        </div>
    )
);

Input.displayName = "Input";

/* BUTTON */

function Submit({ loading, label }: any) {
    return (
        <button
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-700 disabled:opacity-50"
        >
            {loading ? "Please wait..." : label}
        </button>
    );
}


