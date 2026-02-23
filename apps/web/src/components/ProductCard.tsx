"use client";

import type { Product } from "@/lib/types";

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("mn-MN").format(value) + "₮";
}

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  const isOut = product.status === "Out of Stock";

  return (
    <div className="group bg-white rounded-card border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Product Image */}
      <div className="relative h-52 bg-gradient-to-br from-surface-muted to-brand-bg overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#A0AEC0" strokeWidth="1" className="opacity-40">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
        )}

        {/* Status Badge */}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-badge text-xs font-bold shadow-sm ${
            isOut
              ? "bg-amber-100 text-amber-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {isOut ? "Дууссан" : "Бэлэн"}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Model Name */}
        <h3 className="text-card-title text-text-primary">
          {product.name}
        </h3>

        {/* Specs */}
        <ul className="space-y-2 text-spec text-text-muted flex-1">
          <li className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-red-50 flex items-center justify-center flex-shrink-0">
              <span className="text-xs">🔥</span>
            </span>
            <span>Хүчин чадал: <strong className="text-text-secondary">{product.heating_capacity_kw}kW</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center flex-shrink-0">
              <span className="text-xs">📐</span>
            </span>
            <span>Талбай: <strong className="text-text-secondary">{product.heating_area_min}–{product.heating_area_max}м²</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-yellow-50 flex items-center justify-center flex-shrink-0">
              <span className="text-xs">⚡</span>
            </span>
            <span>Цахилгаан: <strong className="text-text-secondary">{product.power || "–"}</strong></span>
          </li>
        </ul>

        {/* Price + CTA */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
          <div className="text-price text-brand-orange-dark">
            {formatPrice(product.price_mnt)}
          </div>
          <button
            onClick={() => onOrder(product)}
            disabled={isOut}
            className={`px-5 py-2.5 rounded-btn text-sm font-semibold transition-all duration-200 ${
              isOut
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-brand-orange text-text-primary hover:bg-brand-orange-dark hover:-translate-y-0.5 shadow-btn"
            }`}
          >
            {isOut ? "Дууссан" : "Захиалах"}
          </button>
        </div>
      </div>
    </div>
  );
}
