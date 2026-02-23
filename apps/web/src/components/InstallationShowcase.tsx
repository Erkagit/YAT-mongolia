"use client";

interface Installation {
  title: string;
  desc: string;
  tag: string;
}

const INSTALLATIONS: Installation[] = [
  {
    title: "Айлын байшин — Эрдэнэт",
    desc: "120м² талбайд суурилуулсан",
    tag: "Амжилттай",
  },
  {
    title: "Хашаа байшин — Дархан",
    desc: "200м² талбайд суурилуулсан",
    tag: "Амжилттай",
  },
  {
    title: "Оффис — Улаанбаатар",
    desc: "300м² талбайд суурилуулсан",
    tag: "Амжилттай",
  },
  {
    title: "Зуслан — Төв аймаг",
    desc: "80м² талбайд суурилуулсан",
    tag: "Амжилттай",
  },
];

export default function InstallationShowcase() {
  return (
    <section id="installation" className="py-section bg-brand-bg">
      <div className="max-w-container mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-brand-orange/10 text-brand-orange-dark text-xs font-bold rounded-badge uppercase tracking-wider mb-4">
            Суурилуулалт
          </span>
          <h2 className="text-section text-text-primary mb-3">
            Бидний ажлууд
          </h2>
          <p className="text-text-muted text-base max-w-lg mx-auto">
            Манай мэргэжлийн баг амжилттай суурилуулсан төслүүдээс.
          </p>
        </div>

        {/* Installation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INSTALLATIONS.map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-card overflow-hidden border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A0AEC0" strokeWidth="1.5" className="mx-auto opacity-40 group-hover:scale-110 transition-transform duration-300">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <p className="text-xs text-text-light mt-2">Зураг нэмэх</p>
                  </div>
                </div>

                {/* Tag */}
                <span className="absolute top-3 left-3 px-3 py-1 bg-brand-green text-white text-xs font-bold rounded-badge shadow-sm">
                  {item.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-bold text-text-primary mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Before / After CTA */}
        <div className="mt-10 bg-white rounded-card border border-gray-100 shadow-card p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-2">
                Суурилуулалтын өмнө ба дараа
              </h3>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                Манай бүтээгдэхүүн нь ямар ч цаг агаарын нөхцөлд тогтвортой 
                ажиллаж, халаалтын зардлыг бодитоор бууруулдаг.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange text-text-primary text-sm font-semibold rounded-btn shadow-btn hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Зөвлөгөө авах
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gray-100 h-32 flex items-center justify-center">
                <span className="text-xs text-text-light font-medium">ӨМНӨ</span>
              </div>
              <div className="rounded-xl bg-brand-bg h-32 flex items-center justify-center border-2 border-brand-green/20">
                <span className="text-xs text-brand-green font-medium">ДАРАА</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
