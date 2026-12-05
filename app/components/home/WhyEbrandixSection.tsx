
"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Clock3,
  UserRound,
  Download,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Ready-to-use designs",
    description:
      "No need to start from a blank page. Choose from professionally designed posters.",
    icon: Palette,
  },
  {
    number: "02",
    title: "Save your valuable time",
    description:
      "Find a design, add your business details and get your poster ready in minutes.",
    icon: Clock3,
  },
  {
    number: "03",
    title: "Make it yours",
    description:
      "Add your business name, contact details and logo to make every poster yours.",
    icon: UserRound,
  },
  {
    number: "04",
    title: "Download and share",
    description:
      "Get your finished poster and share it on WhatsApp, Instagram and other platforms.",
    icon: Download,
  },
];

export function WhyEbrandixSection() {
  return (
    <section className="bg-[#F7F4FB] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Left content */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7536C9]">
              The Ebrandix difference
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#191326] sm:text-4xl lg:text-5xl">
              Good design should be
              <span className="text-[#7536C9]"> simple.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-gray-500">
              Your business deserves to look its best online. We make it
              easier to create beautiful posts without spending hours
              designing them.
            </p>

            <div className="mt-8 hidden lg:block">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#E6DCEF] bg-white px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7536C9]" />
                <span className="text-sm font-medium text-[#30243E]">
                  Designed for everyday business needs
                </span>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-2xl border border-[#EAE4F0] bg-white p-6 sm:p-7"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0E8FA] text-[#7536C9]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-medium text-gray-300">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-[#211A2E]">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
