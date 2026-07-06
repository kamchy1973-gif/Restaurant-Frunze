import { ArrowUp, Award, Phone, Clock, MapPin, MessageSquare } from "lucide-react";
import { REST_INFO } from "../data";

interface FooterProps {
  onSectionChange: (section: string) => void;
}

export default function Footer({ onSectionChange }: FooterProps) {
  const handleScrollToTop = () => {
    onSectionChange("hero");
    const element = document.getElementById("hero");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#180d0a]/90 text-stone-300 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-left mb-12">
        {/* About Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="font-serif text-2xl font-bold text-white tracking-wider text-glow-white">
            <span className="text-amber-500">Ф</span>РУНЗЕ
          </div>
          <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
            Ресторан восточного гостеприимства в Москве у метро Южная. Попробуйте изысканный вкус плова, сочного каре ягненка на углях и традиционной выпечки из тандыра.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 bg-white/5 hover:bg-amber-500 hover:text-stone-950 rounded-full transition-all border border-white/10 text-xs font-semibold">VK</a>
            <a href="#" className="p-2 bg-white/5 hover:bg-amber-500 hover:text-stone-950 rounded-full transition-all border border-white/10 text-xs font-semibold">TG</a>
            <a href="#" className="p-2 bg-white/5 hover:bg-amber-500 hover:text-stone-950 rounded-full transition-all border border-white/10 text-xs font-semibold">WA</a>
          </div>
        </div>

        {/* Contacts column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider text-amber-400">Контакты</h4>
          <ul className="space-y-3 text-xs font-light">
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-amber-500 mt-0.5 shrink-0" />
              <span>{REST_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-amber-500 shrink-0" />
              <a href={`tel:${REST_INFO.phone}`} className="hover:text-amber-500 transition-colors">
                {REST_INFO.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} className="text-amber-500 shrink-0" />
              <span>{REST_INFO.hours}</span>
            </li>
          </ul>
        </div>

        {/* Features list Column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider text-amber-400">Преимущества</h4>
          <ul className="space-y-2 text-xs font-light text-stone-400">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              Халяль продукты
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              Настоящий глиняный тандыр
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              Бесплатная доставка по Чертаново
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              Живая музыка по выходным
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-stone-400">
        <p>© {new Date().getFullYear()} Ресторан «Фрунзе». Все права защищены. Разработано в Москве.</p>
        <button
          onClick={handleScrollToTop}
          className="flex items-center gap-1 bg-white/5 hover:bg-amber-500 hover:text-stone-950 border border-white/10 rounded-xl px-4 py-2.5 transition-all text-xs font-semibold cursor-pointer"
        >
          Наверх
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
