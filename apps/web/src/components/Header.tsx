"use client";

import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-container mx-auto flex items-center justify-between px-5 md:px-8 py-4">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-brand-green flex items-center justify-center shadow-sm">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <span className="text-lg font-bold text-text-primary tracking-tight">YAT Mongolia</span>
            <span className="hidden sm:block text-[10px] text-text-muted font-medium -mt-0.5">Агаарын дулааны насос</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: "#products", label: "Бүтээгдэхүүн" },
            { href: "#benefits", label: "Давуу тал" },
            { href: "#installation", label: "Суурилуулалт" },
            { href: "#contact", label: "Холбоо барих" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-brand-green hover:bg-brand-bg rounded-lg transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:86862527"
            className="ml-3 px-5 py-2.5 bg-brand-orange text-text-primary text-sm font-semibold rounded-btn shadow-btn hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            📞 Залгах
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-brand-bg transition-colors"
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A202C" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <nav className="flex flex-col px-5 py-4 gap-1">
            {[
              { href: "#products", label: "Бүтээгдэхүүн" },
              { href: "#benefits", label: "Давуу тал" },
              { href: "#installation", label: "Суурилуулалт" },
              { href: "#contact", label: "Холбоо барих" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-brand-green hover:bg-brand-bg rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:86862527"
              className="mt-2 px-5 py-3 bg-brand-orange text-text-primary text-sm font-semibold rounded-btn text-center shadow-btn"
            >
              📞 Залгах
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
