
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export function FinalCTASection() {
  const router = useRouter();

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#21113F] px-7 py-16 text-center sm:px-12 sm:py-20"
      >
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-purple-100">
            <Sparkles size={15} />
            Your next post starts here
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Give your business
            <span className="text-[#DCA8FF]"> a better look.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-purple-100/75 sm:text-lg">
            Explore ready-made designs, add your business details and create
            posts that make your business stand out.
          </p>

          <button
            onClick={() => router.push("/auth")}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#54249A] transition-all hover:-translate-y-0.5 hover:bg-[#F3EAFE]"
          >
            Get Started
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
