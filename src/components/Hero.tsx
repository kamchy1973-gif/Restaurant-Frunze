import { Star, MapPin, ChevronRight, Award, Sparkles } from "lucide-react";
import { REST_INFO } from "../data";
import Logo from "./Logo";
import interiorCozyImg from "../assets/images/restaurant_interior_cozy_1783076727773.jpg";

interface HeroProps {
  onOpenBooking: () => void;
  onExploreMenu: () => void;
  onOpenChatBot: () => void;
}

export default function Hero({ onOpenBooking, onExploreMenu, onOpenChatBot }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-120px)] flex items-center justify-center bg-[#110705] text-white overflow-hidden py-16 sm:py-24"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={interiorCozyImg}
          alt="Ресторан Фрунзе интерьер"
          className="w-full h-full object-cover scale-105 opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#110705] via-[#110705]/90 to-[#110705]/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#110705] via-transparent to-transparent opacity-90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 sm:space-y-8">
          {/* Tagline / Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-amber-200 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] animate-fade-in shadow-inner">
            <Award size={14} className="text-amber-500 animate-pulse" />
            Современная восточная кухня в Москве
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight text-white tracking-wide text-glow-white">
              Ресторан <span className="text-amber-500 text-glow">Фрунзе</span>
            </h1>
            <p className="font-serif text-lg sm:text-2xl text-amber-100/90 italic font-light tracking-wide">
              Ароматы чайных трав и сочного плова в ТРЦ «Глобал Сити»
            </p>
          </div>

          {/* Slogan Description */}
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed max-w-xl">
            Погрузитесь в атмосферу восточного гостеприимства у метро Южная. Настоящий узбекский плов в казане, сочные манты ручной лепки, нежнейшее каре ягненка на углях и традиционная выпечка из глиняного тандыра.
          </p>

          {/* Info Strips (Address & Metro) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-stone-200 text-sm font-light w-full border-t border-b border-white/5 py-4">
            <div className="flex items-center gap-2.5">
              <MapPin size={18} className="text-amber-500 shrink-0" />
              <div>
                <p className="font-medium text-white">Адрес ресторана</p>
                <p className="text-xs text-stone-400">{REST_INFO.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#E31E24] text-white flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">
                M
              </div>
              <div>
                <p className="font-medium text-white">Станция Южная</p>
                <p className="text-xs text-stone-400">{REST_INFO.metro}</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-7 py-3.5 rounded-xl transition-all shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2"
            >
              Забронировать столик
              <ChevronRight size={18} />
            </button>
            <button
              onClick={onExploreMenu}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold px-7 py-3.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center"
            >
              Посмотреть меню
            </button>
            <button
              onClick={onOpenChatBot}
              className="w-full sm:w-auto bg-amber-500/10 hover:bg-amber-500/15 text-amber-300 border border-amber-500/20 hover:border-amber-500/40 font-semibold px-7 py-3.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2 group/btn"
            >
              <Sparkles size={16} className="text-amber-400 group-hover/btn:animate-pulse" />
              Спросить ИИ
            </button>
          </div>
        </div>

        {/* Right Stat Cards Column */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full items-center">
          {/* Magnificent Brand Logo */}
          <div className="flex justify-center items-center py-2">
            <Logo size="2xl" className="hover:scale-105 transition-all duration-300 animate-fade-in" />
          </div>

          <div className="grid grid-cols-2 gap-4 w-full">
            {/* Stat Card 1 */}
            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex flex-col items-start text-left space-y-2">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-amber-500">
                <Star size={16} fill="#f59e0b" className="text-amber-500" />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-100">4.9 / 5</p>
                <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                  Высокий рейтинг в Яндекс.Картах на основе реальных отзывов гостей.
                </p>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="bg-white/5 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex flex-col items-start text-left space-y-2">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-amber-500 font-serif font-bold text-sm leading-none flex items-center justify-center w-8 h-8">
                ₽
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-100">~1700 ₽</p>
                <p className="text-[10px] text-stone-400 font-light leading-relaxed">
                  Средний чек на гостя. Умеренные цены для превосходного качества.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave/Bottom Curve - Modified for Dark continuous theme */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5"></div>
    </section>
  );
}
