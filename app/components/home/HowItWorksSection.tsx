
"use client";

import { ArrowRight, Check, Download, Palette, Store } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";

const steps = [
  {
    number: "01",
    title: "Choose a design",
    description:
      "Explore our collection and pick a design that suits your business or occasion.",
    icon: Palette,
    detail: "Browse ready-made designs",
  },
  {
    number: "02",
    title: "Add your details",
    description:
      "Add your business name, logo and contact details to make the design yours.",
    icon: Store,
    detail: "Your brand, your identity",
  },
  {
    number: "03",
    title: "Download & share",
    description:
      "Get your personalised poster and share it with your customers on social media.",
    icon: Download,
    detail: "Ready to share",
  },
];

export function HowItWorksSection() {
  const router = useRouter();

  return (
    <section
      id="how-it-works"
      className="bg-[#F7F4FB] px-5 sm:px-8 py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-[2px] bg-purple-600" />
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-purple-700">
              Simple by design
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171321]">
            Great designs.
            <br />
            <span className="text-[#7430D9]">Just three steps.</span>
          </h2>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-relaxed">
            No complicated tools. No design experience needed.
            Just choose, personalise and share.
          </p>
        </div>

        {/* STEPS */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-7">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative bg-white rounded-2xl p-7 sm:p-8 border border-purple-100/80"
              >
                {/* NUMBER */}
                <div className="flex items-center justify-between mb-10">
                  <span className="text-5xl font-bold tracking-tight text-[#E8DDF7]">
                    {step.number}
                  </span>

                  <div className="w-12 h-12 rounded-xl bg-[#F1E8FC] flex items-center justify-center text-[#6525D9]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>

                {/* CONTENT */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#211B2D]">
                  {step.title}
                </h3>

                <p className="mt-3 text-gray-500 leading-relaxed text-sm sm:text-base min-h-[72px]">
                  {step.description}
                </p>

                {/* DETAIL */}
                <div className="mt-7 pt-5 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-purple-700">
                  <Check size={16} />
                  {step.detail}
                </div>

              </motion.div>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 bg-[#24134D] rounded-2xl px-7 sm:px-10 py-8">

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Your next post starts here.
            </h3>
            <p className="text-sm text-purple-200 mt-2">
              Find a design and give your business a fresh look.
            </p>
          </div>

          <button
            onClick={() => router.push("/auth")}
            className="shrink-0 inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-white text-[#5121B5] font-semibold hover:bg-purple-50 transition-colors"
          >
            Get Started
            <ArrowRight size={18} />
          </button>

        </div>

      </div>
    </section>
  );
}
