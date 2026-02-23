"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

interface AreaOption {
  label: string;
  value?: string;
  min?: number;
  max?: number;
}

const AREA_OPTIONS: AreaOption[] = [
  { label: "Бүгд", value: "all" },
  { label: "60–100м²", min: 60, max: 100 },
  { label: "80–120м²", min: 80, max: 120 },
  { label: "120–180м²", min: 120, max: 180 },
  { label: "180–260м²", min: 180, max: 260 },
  { label: "200–300м²", min: 200, max: 300 },
  { label: "340–400м²", min: 340, max: 400 },
];

interface ProductGridProps {
  products: Product[];
  onOrder: (product: Product) => void;
}

export default function ProductGrid({ products, onOrder }: ProductGridProps) {
  const [filter, setFilter] = useState("all");

  const filtered = products.filter((p) => {
    if (filter === "all") return true;
    const opt = AREA_OPTIONS.find((o) => o.label === filter);
    if (!opt || opt.min === undefined || opt.max === undefined) return true;
    return p.heating_area_min <= opt.max && p.heating_area_max >= opt.min;
  });

  return (
    <section id="products" className="py-section bg-brand-bg">
      <div className="max-w-container mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-brand-green/10 text-brand-green text-xs font-bold rounded-badge uppercase tracking-wider mb-4">
            Бүтээгдэхүүн
          </span>
          <h2 className="text-section text-text-primary mb-3">
            Бүтээгдэхүүний каталог
          </h2>
          <p className="text-text-muted text-base max-w-lg mx-auto">
            Талбайн хэмжээнээс шалтгаалан тохирох загвараа сонгоорой.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {AREA_OPTIONS.map((o) => {
            const val = o.value || o.label;
            const isActive = filter === val;
            return (
              <button
                key={o.label}
                onClick={() => setFilter(val)}
                className={`px-4 py-2 rounded-badge text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-brand-green text-white shadow-sm"
                    : "bg-white text-text-secondary border border-gray-200 hover:border-brand-green hover:text-brand-green"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onOrder={onOrder} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-3 opacity-40">🔍</div>
            <p className="text-text-muted">
              Энэ шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
