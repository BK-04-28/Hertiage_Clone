"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCT_CATEGORIES, PRODUCTS_CATALOG } from "@/lib/data";

export default function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCat = searchParams.get("category") || "all";
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [query, setQuery] = useState("");

  const activeCategory = useMemo(() => {
    const urlCat = searchParams.get("category");
    if (urlCat && PRODUCT_CATEGORIES.some((c) => c.slug === urlCat)) {
      return urlCat;
    }
    return selectedCat;
  }, [searchParams, selectedCat]);

  const handleSelect = (slug: string) => {
    setSelectedCat(slug);
    router.replace(slug === "all" ? "/products" : `/products?category=${slug}`, {
      scroll: false,
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS_CATALOG.filter((p) => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      {/* Search & Count */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search milk, curd, ghee, paneer, lassi..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 focus:border-[#259821] focus:outline-none text-sm bg-white shadow-xs"
          />
        </div>
        <p className="text-sm text-[#636362]">
          Showing <span className="font-bold text-[#259821]">{filtered.length}</span>{" "}
          products
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {PRODUCT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleSelect(cat.slug)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#259821] text-white border-[#259821] shadow-sm"
                  : "bg-white text-[#4e4f50] border-gray-200 hover:border-[#259821] hover:text-[#259821]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#f8faf8] rounded-xl border border-gray-100">
          <p className="text-lg font-semibold text-[#343434] mb-2">
            No products found
          </p>
          <p className="text-sm text-[#636362] mb-5">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleSelect("all");
            }}
            className="px-5 py-2 rounded-full bg-[#259821] text-white text-sm font-semibold hover:bg-[#187115] cursor-pointer"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative bg-gradient-to-b from-[#f7fbf7] to-white h-52 flex items-center justify-center p-5">
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-[#259821] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4aa147] mb-1">
                  {item.categoryLabel}
                </span>
                <h3 className="text-[17px] font-bold text-[#343434] mb-2">
                  {item.name}
                </h3>
                <p className="text-[13.5px] text-[#636362] leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 text-[11.5px] font-semibold text-[#4e4f50]">
                  {item.fat && (
                    <span className="bg-[#eef7ee] text-[#187115] px-2.5 py-1 rounded-full">
                      Fat: {item.fat}
                    </span>
                  )}
                  {item.snf && (
                    <span className="bg-[#e8f4fb] text-[#007dc3] px-2.5 py-1 rounded-full">
                      SNF: {item.snf}
                    </span>
                  )}
                  {item.pack && (
                    <span className="bg-gray-100 text-[#4e4f50] px-2.5 py-1 rounded-full">
                      {item.pack}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
