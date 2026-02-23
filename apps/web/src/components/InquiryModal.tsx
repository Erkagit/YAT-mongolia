"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { submitInquiry } from "@/lib/api";
import type { Product } from "@/lib/types";

interface InquiryModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function InquiryModal({ product, onClose }: InquiryModalProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await submitInquiry({
      productId: product?.id || null,
      productName: product?.name || "Бүтээгдэхүүн сонгоогүй",
      ...form,
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-5 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-card max-w-lg w-full p-7 shadow-modal animate-slide-up border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-text-primary">Захиалга өгөх</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-surface-muted hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <p className="text-sm text-text-muted mb-6">
          Онлайн төлбөргүй. Бид тантай удахгүй холбогдоно.
        </p>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#48A047" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h4 className="text-base font-bold text-text-primary mb-1">Амжилттай илгээгдлээ!</h4>
            <p className="text-sm text-text-muted">Манай борлуулалтын баг тантай удахгүй холбогдоно.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Product Display */}
            <div className="px-4 py-3 rounded-btn bg-brand-bg border border-brand-bg-deep text-sm text-text-secondary font-medium">
              {product?.name || "Бүтээгдэхүүн сонгоогүй"}
            </div>

            <input
              type="text"
              name="name"
              placeholder="Нэр"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-btn border border-gray-200 bg-surface-muted text-sm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Утасны дугаар"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-btn border border-gray-200 bg-surface-muted text-sm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
            />
            <input
              type="text"
              name="location"
              placeholder="Байршил (хот, дүүрэг)"
              value={form.location}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-btn border border-gray-200 bg-surface-muted text-sm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
            />
            <textarea
              name="message"
              placeholder="Нэмэлт мэдээлэл..."
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-btn border border-gray-200 bg-surface-muted text-sm text-text-primary placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all min-h-[100px] resize-y"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-brand-orange text-text-primary font-bold text-sm rounded-btn shadow-btn hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-25" />
                    <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Илгээж байна...
                </span>
              ) : (
                "Илгээх"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
