"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-section bg-white">
      <div className="max-w-container mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-brand-green/10 text-brand-green text-xs font-bold rounded-badge uppercase tracking-wider mb-4">
            Холбоо барих
          </span>
          <h2 className="text-section text-text-primary mb-3">
            Бидэнтэй холбогдоорой
          </h2>
          <p className="text-text-muted text-base max-w-lg mx-auto">
            Онлайн төлбөр байхгүй. Зөвхөн лавлагаа, захиалга авна.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* Phone Card */}
          <div className="bg-surface-muted rounded-card p-6 border border-gray-100 hover:shadow-card-hover transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-xl mb-4">
              📞
            </div>
            <h3 className="text-base font-bold text-text-primary mb-3">Утас</h3>
            <div className="space-y-2">
              <a
                href="tel:86862527"
                className="flex items-center gap-2 text-text-secondary hover:text-brand-green transition-colors group"
              >
                <span className="w-1.5 h-1.5 bg-brand-green rounded-full group-hover:scale-125 transition-transform" />
                <span className="text-sm font-medium">86862527</span>
              </a>
              <a
                href="tel:90008886"
                className="flex items-center gap-2 text-text-secondary hover:text-brand-green transition-colors group"
              >
                <span className="w-1.5 h-1.5 bg-brand-green rounded-full group-hover:scale-125 transition-transform" />
                <span className="text-sm font-medium">90008886</span>
              </a>
              <a
                href="tel:1375419566"
                className="flex items-center gap-2 text-text-secondary hover:text-brand-green transition-colors group"
              >
                <span className="w-1.5 h-1.5 bg-brand-green rounded-full group-hover:scale-125 transition-transform" />
                <span className="text-sm font-medium">1375419566</span>
              </a>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-surface-muted rounded-card p-6 border border-gray-100 hover:shadow-card-hover transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center text-xl mb-4">
              📍
            </div>
            <h3 className="text-base font-bold text-text-primary mb-3">Хаяг</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Эрдэнэт хот, Хуан Ю худалдааны төвийн баруун тал, 7-26 тоот
            </p>
            <div className="mt-4 rounded-xl overflow-hidden border border-gray-200 h-32 bg-gray-100 flex items-center justify-center">
              <span className="text-text-muted text-sm">🗺️ Газрын зураг</span>
            </div>
          </div>

          {/* Social Card */}
          <div className="bg-surface-muted rounded-card p-6 border border-gray-100 hover:shadow-card-hover transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl mb-4">
              💬
            </div>
            <h3 className="text-base font-bold text-text-primary mb-3">Сошиал хаяг</h3>
            <a
              href="https://www.facebook.com/search/top?q=YAT%20Mongolia"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-500 text-white text-sm font-semibold rounded-btn hover:bg-blue-600 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              YAT Mongolia
            </a>

            {/* QR Code */}
            <div className="mt-5 p-4 bg-white rounded-xl border border-gray-200 text-center">
              <p className="text-xs font-bold text-text-secondary mb-3 uppercase tracking-wider">QR код</p>
              <svg
                width="100"
                height="100"
                viewBox="0 0 120 120"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto"
              >
                <rect width="120" height="120" fill="#f7faf3" />
                <rect x="10" y="10" width="30" height="30" fill="#48A047" rx="4" />
                <rect x="80" y="10" width="30" height="30" fill="#48A047" rx="4" />
                <rect x="10" y="80" width="30" height="30" fill="#48A047" rx="4" />
                <rect x="50" y="50" width="20" height="20" fill="#1A202C" rx="2" />
                <rect x="15" y="15" width="20" height="20" fill="#f7faf3" rx="2" />
                <rect x="85" y="15" width="20" height="20" fill="#f7faf3" rx="2" />
                <rect x="15" y="85" width="20" height="20" fill="#f7faf3" rx="2" />
              </svg>
              <p className="text-[10px] text-text-light mt-2">Скан хийж холбогдоорой</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
