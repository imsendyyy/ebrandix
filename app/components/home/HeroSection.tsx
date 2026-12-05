
"use client";

import { ArrowRight, MoveUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Template = {
  _id: string;
  name: string;
  category: string;
  backgroundUrl: string;
};

export function HeroSection() {
  const router = useRouter();

  const [templates, setTemplates] = useState<Template[]>([]);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await fetch("/api/templates");
        const data = await res.json();

        const list = Array.isArray(data)
          ? data
          : data.templates || [];

        setTemplates(list.slice(0, 4));
      } catch (error) {
        console.error("Unable to load templates:", error);
      }
    };

    fetchTemplates();
  }, []);

  return (
    <section className="relative bg-[#FAF9FC] pt-36 pb-20 px-5 sm:px-8 overflow-hidden">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="w-10 h-[2px] bg-purple-600" />
            <span className="text-sm font-semibold tracking-[0.16em] uppercase text-purple-700">
              Your everyday design partner
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[76px] leading-[1.05] font-bold tracking-[-0.055em] text-[#171321]">
            Make your
            <br />
            business
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A020E0] to-[#4930D8]">
              stand out.
            </span>
          </h1>

          <p className="mt-7 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-lg">
            Beautiful social media designs for your business.
            Choose a design, add your details and share it with the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-9">

            <button
              onClick={() => router.push("/auth")}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#6525D9] text-white font-semibold hover:bg-[#5020B5] transition-colors shadow-lg shadow-purple-900/15"
            >
              Get Started
              <ArrowRight size={19} />
            </button>

            <a
              href="#designs"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-gray-300 text-[#211B2D] font-semibold hover:border-purple-400 hover:text-purple-700 transition-colors"
            >
              Explore Designs
              <MoveUpRight size={18} />
            </a>

          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-gray-500">
            <span>✓ Ready-to-use designs</span>
            <span>✓ Your business details</span>
            <span>✓ Easy downloads</span>
          </div>
        </motion.div>

        {/* RIGHT SIDE - REAL POSTER SHOWCASE */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >

          <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-[570px] mx-auto">

            {templates.length > 0 ? (
              templates.map((template, index) => (
                <motion.div
                  key={template._id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.12 }}
                  whileHover={{ y: -7 }}
                  className={`relative aspect-square overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-900/10 ${
                    index === 1 || index === 3 ? "mt-8" : ""
                  }`}
                >
                  <img
                    src={template.backgroundUrl}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-12">
                    <p className="text-white text-sm font-semibold">
                      {template.name}
                    </p>
                    <p className="text-white/75 text-xs mt-1">
                      {template.category}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-100 to-purple-300 flex items-center justify-center text-center p-6">
                  <span className="text-3xl font-bold text-purple-900">
                    Your
                    <br />
                    Business
                    <br />
                    Deserves More.
                  </span>
                </div>

                <div className="aspect-square mt-8 rounded-2xl bg-[#181344] flex items-center justify-center text-center p-6">
                  <span className="text-3xl font-bold text-white">
                    BIG
                    <br />
                    FESTIVAL
                    <br />
                    OFFER
                  </span>
                </div>

                <div className="aspect-square rounded-2xl bg-[#F8D9D2] flex items-center justify-center text-center p-6">
                  <span className="text-3xl font-bold text-[#9C3228]">
                    Celebrate
                    <br />
                    Every
                    <br />
                    Moment.
                  </span>
                </div>

                <div className="aspect-square mt-8 rounded-2xl bg-[#E7E4FF] flex items-center justify-center text-center p-6">
                  <span className="text-3xl font-bold text-[#4930D8]">
                    Special
                    <br />
                    Deals
                    <br />
                    Inside!
                  </span>
                </div>
              </>
            )}

          </div>

          <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white border border-gray-100 shadow-xl rounded-xl px-5 py-4">
            <p className="text-xs text-gray-500">
              Designed for businesses
            </p>
            <p className="text-lg font-bold text-[#211B2D]">
              Made to be shared.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
