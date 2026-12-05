"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Template = {
    _id: string;
    name: string;
    category: string;
    backgroundUrl: string;
};

export default function AuthVisual() {
    const [templates, setTemplates] = useState<Template[]>([]);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await fetch("/api/templates");
                const data = await res.json();

                if (!res.ok) return;

                const list = Array.isArray(data)
                    ? data
                    : data.templates || [];

                setTemplates(list.slice(0, 4));
            } catch (error) {
                console.error("Failed to load templates:", error);
            }
        };

        fetchTemplates();
    }, []);

    return (
        <section className="flex w-full flex-col bg-[#F7F4FB] px-5 py-5 sm:px-8 sm:py-7 lg:h-screen lg:w-1/2 lg:overflow-hidden lg:px-10 lg:py-7 xl:px-16">

            {/* Brand */}
            <Link href="/" className="inline-flex w-fit">
                <Image
                    src="/Ebrandix-logo-light.png"
                    alt="Ebrandix"
                    width={160}
                    height={48}
                    priority
                    className="h-auto w-32 object-contain lg:w-36"
                />
            </Link>

            {/* Main content */}
            <div className="my-7 w-full lg:my-auto">

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7536C9] lg:mb-3 lg:text-xs">
                        Your everyday design partner
                    </p>

                    <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-[#191326] sm:text-4xl xl:text-5xl">
                        Make every post
                        <span className="text-[#7536C9]"> count.</span>
                    </h1>

                    <p className="mt-3 max-w-md text-sm leading-6 text-gray-500 lg:mt-4 lg:text-base lg:leading-7">
                        Discover beautiful ready-made designs for your business.
                        Add your details, download and share with the world.
                    </p>
                </motion.div>


                <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-3 lg:mt-8 lg:gap-4">
                    {templates.length > 0 ? (
                        templates.map((template, index) => (
                            <motion.div
                                key={template._id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.08,
                                }}
                                className="mx-auto w-full max-w-[90px] overflow-hidden rounded-lg border border-white bg-white p-1 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:max-w-[110px] lg:max-w-[190px] lg:rounded-2xl lg:p-2"
                            >
                                <div className="aspect-square overflow-hidden rounded-md bg-[#F0ECF5] lg:rounded-xl">
                                    <img
                                        src={template.backgroundUrl}
                                        alt={template.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <div className="hidden px-2 pb-1 pt-2 lg:block">
                                    <p className="truncate text-xs font-semibold text-[#211A2E]">
                                        {template.name}
                                    </p>
                                    <p className="mt-1 text-[10px] text-gray-400">
                                        {template.category}
                                    </p>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className="mx-auto aspect-square w-full max-w-[90px] animate-pulse rounded-lg bg-white sm:max-w-[110px] lg:max-w-[190px] lg:rounded-2xl"
                            />
                        ))
                    )}
                </div>


                <p className="mt-4 text-center text-[10px] text-gray-400 lg:mt-5 lg:text-xs">
                    Beautiful designs. Simple creation. Made for your business.
                </p>
            </div>

            {/* Footer - desktop only */}
            <div className="hidden items-center justify-between text-xs text-gray-400 lg:flex">
                <span>© {new Date().getFullYear()} Ebrandix</span>
                <span>Designed for businesses</span>
            </div>

        </section>
    );
}