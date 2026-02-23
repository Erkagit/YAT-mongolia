"use client";

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800">
        {/* Winter house background placeholder - replace with real image */}
        <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%201440%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20style%3D%22stop-color%3A%2364748b%22/%3E%3Cstop%20offset%3D%22100%25%22%20style%3D%22stop-color%3A%231e3a5f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20fill%3D%22url(%23a)%22%20width%3D%221440%22%20height%3D%22900%22/%3E%3C/svg%3E')] bg-cover bg-center" />
        {/* Decorative snowflake particles */}
        <div className="absolute top-20 right-[15%] w-2 h-2 bg-white/20 rounded-full animate-float" />
        <div className="absolute top-40 right-[30%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-32 left-[20%] w-1 h-1 bg-white/10 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-container mx-auto px-5 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-white">
            {/* Brand badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse-soft" />
              <span className="text-xs font-medium text-white/80">YAT Mongolia — Албан ёсны дистрибьютор</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-hero mb-6 leading-tight">
              <span className="text-brand-red font-black">-50°C</span> хүйтэнд тэсвэртэй
              <br />
              <span className="text-brand-orange">—</span>{" "}
              <span className="text-brand-red font-black">40%</span> цахилгаан хэмнэнэ
            </h1>

            <p className="text-white/70 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
              Агаарын дулааны насосны тэргүүлэгч брэнд. Монголын өвлийн хахир хүйтэнд 
              тохирсон халаалтын ухаалаг шийдэл.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="px-8 py-4 bg-brand-orange text-text-primary font-bold text-base rounded-btn shadow-btn hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Бүтээгдэхүүн үзэх →
              </a>
              <button
                onClick={() => onOrderClick()}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold text-base rounded-btn hover:bg-white/20 transition-all duration-200"
              >
                Захиалга өгөх
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-brand-orange">500+</div>
                <div className="text-xs text-white/50 mt-0.5">Суурилуулалт</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-brand-orange">3 жил</div>
                <div className="text-xs text-white/50 mt-0.5">Баталгаат хугацаа</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-brand-orange">24/7</div>
                <div className="text-xs text-white/50 mt-0.5">Үйлчилгээ</div>
              </div>
            </div>
          </div>

          {/* Right: Highlight Badges */}
          <div className="hidden lg:flex flex-col items-center gap-6">
            {/* Big circular badge - key number */}
            <div className="relative">
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-brand-orange to-brand-orange-dark shadow-2xl flex flex-col items-center justify-center text-center animate-pulse-soft">
                <span className="text-5xl font-black text-white">-50°C</span>
                <span className="text-sm font-bold text-white/90 mt-1">хүйтэнд ажиллана</span>
              </div>
              {/* Orbit ring */}
              <div className="absolute -inset-4 border-2 border-dashed border-white/10 rounded-full" />
            </div>

            {/* Smaller badge */}
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-brand-green to-brand-green-dark shadow-xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black text-white">40%</span>
              <span className="text-xs font-bold text-white/90 mt-0.5">хэмнэлт</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#E6F2D8" />
        </svg>
      </div>
    </section>
  );
}
