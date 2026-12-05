
"use client";

import { motion } from "framer-motion";
import {
  Plane,
  HeartPulse,
  Utensils,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";
import { useRouter } from "next/navigation";

const businesses = [
  {
    number: "01",
    title: "Travel & Tourism",
    description:
      "Promote holiday packages, tour offers and exciting destinations.",
    icon: Plane,
    color: "#EDE7FF",
    iconColor: "#7040C8",
  },
  {
    number: "02",
    title: "Hospitals & Clinics",
    description:
      "Share health tips, awareness posts and important announcements.",
    icon: HeartPulse,
    color: "#FCE8F0",
    iconColor: "#D34C83",
  },
  {
    number: "03",
    title: "Food & Restaurants",
    description:
      "Showcase your menu, special offers and delicious new arrivals.",
    icon: Utensils,
    color: "#FFF0DD",
    iconColor: "#D88A32",
  },
  {
    number: "04",
    title: "Retail & Local Shops",
    description:
      "Highlight new arrivals, festive greetings and seasonal offers.",
    icon: ShoppingBag,
    color: "#E5F1FF",
    iconColor: "#347BC5",
  },
];

export function MadeForEveryBusinessSection() {
  const router = useRouter();

  return (
    <section
      id="businesses"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7536C9]">
              Made for your business
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#191326] sm:text-4xl lg:text-5xl">
              Whatever your business,
              <span className="text-[#7536C9]"> we have a design for it.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-gray-500">
            From everyday updates to special occasions, find designs that
            help your business stay connected with its customers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {businesses.map((business, index) => {
            const Icon = business.icon;

            return (
              <motion.div
                key={business.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex min-h-[260px] flex-col rounded-2xl border border-[#EEEAF3] bg-[#FCFBFD] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#DCC9F3] hover:shadow-xl hover:shadow-purple-100/50"
              >
                <div className="mb-8 flex items-start justify-between">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: business.color }}
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.8}
                      style={{ color: business.iconColor }}
                    />
                  </div>

                  <span className="text-sm font-medium text-gray-300">
                    {business.number}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className="mb-2 text-xl font-semibold text-[#211A2E]">
                    {business.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500">
                    {business.description}
                  </p>

                  <button
                    onClick={() => router.push("/auth")}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7536C9]"
                  >
                    Get started
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
