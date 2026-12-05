
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";

type Template = {
  _id: string;
  name: string;
  category: string;
  backgroundUrl: string;
};

const categories = [
  { label: "All Designs", value: "all" },
  { label: "Festivals", value: "festival" },
  { label: "Offers", value: "offer" },
  { label: "Business", value: "business" },
  { label: "Social Media", value: "general" },
];

export function PosterGallerySection() {
  const router = useRouter();

  const carouselRef = useRef<HTMLDivElement>(null);

  const [templates, setTemplates] = useState<Template[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // Fetch templates
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await fetch("/api/templates");

        if (!res.ok) {
          throw new Error("Unable to load designs");
        }

        const data = await res.json();

        const list = Array.isArray(data)
          ? data
          : data.templates || [];

        setTemplates(list);
      } catch (error) {
        console.error("Template fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  // Filter templates
  const filteredTemplates = useMemo(() => {
    if (activeCategory === "all") {
      return templates;
    }

    return templates.filter(
      (template) =>
        template.category?.toLowerCase() === activeCategory
    );
  }, [templates, activeCategory]);

  // Reset carousel when category changes
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  // Carousel navigation
  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const scrollAmount = carouselRef.current.clientWidth * 0.8;

    carouselRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="designs"
      className="bg-white px-5 sm:px-8 py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">

          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-[2px] bg-purple-600" />

              <span className="text-xs font-bold tracking-[0.18em] uppercase text-purple-700">
                The design collection
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171321]">
              Designs for every
              <span className="text-[#7430D9]"> occasion.</span>
            </h2>

            <p className="mt-4 text-gray-500 text-base sm:text-lg max-w-xl">
              From festival greetings to business promotions,
              find a design that speaks for your brand.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4">

            <button
              onClick={() => router.push("/auth")}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
            >
              Explore all designs
              <ArrowRight size={17} />
            </button>

            {/* DESKTOP CAROUSEL ARROWS */}
            <div className="hidden md:flex items-center gap-2">

              <button
                onClick={() => scrollCarousel("left")}
                aria-label="Previous designs"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={() => scrollCarousel("right")}
                aria-label="Next designs"
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-colors"
              >
                <ChevronRight size={20} />
              </button>

            </div>

          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                activeCategory === category.value
                  ? "bg-[#6525D9] text-white"
                  : "bg-[#F5F3F8] text-gray-600 hover:bg-purple-50 hover:text-purple-700"
              }`}
            >
              {category.label}
            </button>
          ))}

        </div>

        {/* HORIZONTAL CAROUSEL */}
        {loading ? (

          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="shrink-0 w-[72vw] max-w-[270px] sm:w-[250px] lg:w-[270px]"
              >
                <div className="aspect-square rounded-2xl bg-gray-100 animate-pulse" />

                <div className="h-4 bg-gray-100 rounded mt-4 w-3/4 animate-pulse" />

                <div className="h-3 bg-gray-100 rounded mt-2 w-1/2 animate-pulse" />
              </div>
            ))}
          </div>

        ) : filteredTemplates.length > 0 ? (

          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >

            {filteredTemplates.map((template) => (
              <div
                key={template._id}
                className="group shrink-0 w-[72vw] max-w-[270px] sm:w-[250px] lg:w-[270px] snap-start"
              >

                {/* POSTER IMAGE */}
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F5F3F8]">

                  <img
                    src={template.backgroundUrl}
                    alt={template.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

                </div>

                {/* POSTER DETAILS */}
                <div className="pt-3 px-1">

                  <h3 className="text-sm sm:text-base font-semibold text-[#211B2D] truncate">
                    {template.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 mt-1 capitalize">
                    {template.category}
                  </p>

                </div>

              </div>
            ))}

          </div>

        ) : (

          <div className="rounded-2xl bg-[#FAF9FC] border border-gray-100 py-16 px-5 text-center">

            <h3 className="text-lg font-semibold text-gray-800">
              No designs found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Try another category to explore available designs.
            </p>

          </div>

        )}

        {/* MOBILE CTA */}
        <div className="mt-7 text-center md:hidden">

          <button
            onClick={() => router.push("/auth")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#6525D9] text-white text-sm font-semibold hover:bg-[#5020B5] transition-colors"
          >
            Explore all designs
            <ArrowRight size={17} />
          </button>

        </div>

      </div>
    </section>
  );
}
