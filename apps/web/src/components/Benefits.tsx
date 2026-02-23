"use client";

interface Benefit {
  icon: string;
  title: string;
  desc: string;
  color: string;
  accent: string;
}

const BENEFITS: Benefit[] = [
  {
    icon: "🔥",
    title: "Халаалтын зардал 50% бууруулна",
    desc: "Уламжлалт халаалтаас хэд дахин хямд, урт хугацааны хэмнэлт.",
    color: "bg-red-50",
    accent: "text-red-500",
  },
  {
    icon: "⚡",
    title: "Цахилгааны хэрэглээ 40% хэмнэнэ",
    desc: "Эрчим хүчний хэрэглээг мэдэгдэхүйц бууруулна.",
    color: "bg-yellow-50",
    accent: "text-yellow-500",
  },
  {
    icon: "❄️",
    title: "-50°C хүйтэнд тэсвэртэй",
    desc: "Монголын хахир өвөлд зориулан бүтээгдсэн дээд зэрэглэлийн технологи.",
    color: "bg-blue-50",
    accent: "text-blue-500",
  },
  {
    icon: "🌿",
    title: "Байгальд ээлтэй",
    desc: "Хүлэмжийн хийн ялгарал бага, ногоон эрчим хүчний шийдэл.",
    color: "bg-green-50",
    accent: "text-green-500",
  },
  {
    icon: "🛡️",
    title: "3 жилийн баталгаат хугацаа",
    desc: "Итгэлтэй ашиглах, мэргэжлийн үйлчилгээ, засварын дэмжлэг.",
    color: "bg-purple-50",
    accent: "text-purple-500",
  },
  {
    icon: "🔧",
    title: "Мэргэжлийн суурилуулалт",
    desc: "Туршлагатай инженерүүд бүрэн суурилуулалт хийнэ.",
    color: "bg-orange-50",
    accent: "text-orange-500",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-section bg-white">
      <div className="max-w-container mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-brand-orange/10 text-brand-orange-dark text-xs font-bold rounded-badge uppercase tracking-wider mb-4">
            Давуу тал
          </span>
          <h2 className="text-section text-text-primary mb-3">
            Хэмнэлт ба үр ашиг
          </h2>
          <p className="text-text-muted text-base max-w-lg mx-auto">
            Халаалтын шийдлээ ухаалгаар шинэчилж, урт хугацаанд хэмнэлт хийгээрэй.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              className="group bg-surface-muted rounded-card p-6 hover:bg-white hover:shadow-card-hover border border-transparent hover:border-gray-100 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${b.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {b.icon}
              </div>
              <h3 className="text-base font-bold text-text-primary mb-2">
                {b.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-12 bg-gradient-to-r from-brand-green to-brand-green-dark rounded-card p-8 md:p-10 text-white text-center">
          <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            <div>
              <div className="text-4xl md:text-5xl font-black">-50°C</div>
              <div className="text-sm text-white/70 mt-1">хүйтэнд ажиллана</div>
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div>
              <div className="text-4xl md:text-5xl font-black">40%</div>
              <div className="text-sm text-white/70 mt-1">цахилгаан хэмнэнэ</div>
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div>
              <div className="text-4xl md:text-5xl font-black">50%</div>
              <div className="text-sm text-white/70 mt-1">халаалтын зардал хэмнэнэ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
