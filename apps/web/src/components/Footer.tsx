"use client";

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-container mx-auto px-5 md:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-green flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="text-lg font-bold">YAT Mongolia</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Монголын хахир өвлийн хүйтэнд зориулсан агаарын дулааны насосны тэргүүлэгч компани.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/70 mb-4">Холбоос</h4>
            <ul className="space-y-2">
              {[
                { href: "#products", label: "Бүтээгдэхүүн" },
                { href: "#benefits", label: "Давуу тал" },
                { href: "#installation", label: "Суурилуулалт" },
                { href: "#contact", label: "Холбоо барих" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-brand-orange transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/70 mb-4">Холбоо барих</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>📞 86862527, 90008886</li>
              <li>📍 Эрдэнэт хот, 7-26 тоот</li>
              <li>
                <a
                  href="https://www.facebook.com/search/top?q=YAT%20Mongolia"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-orange transition-colors"
                >
                  💬 Facebook: YAT Mongolia
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © 2026 YAT Mongolia. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <p className="text-xs text-white/30">
            Онлайн төлбөргүй — Зөвхөн захиалга, лавлагаа
          </p>
        </div>
      </div>
    </footer>
  );
}
