import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, Navigation } from "lucide-react";
import { REST_INFO } from "../data";
import facadeSignImg from "../assets/images/restaurant_facade_real_1783083804865.jpg";

export default function ContactsSection() {
  const directions = [
    { step: "1", text: "Доезжаете до станции метро «Южная» (серая ветка)." },
    { step: "2", text: "Выходите из метро через Выход №1 (на сторону улицы Днепропетровская)." },
    { step: "3", text: "Пройдите прямо около 150 метров — вы увидите главный вход в ТРЦ «Глобал Сити»." },
    { step: "4", text: "Зайдите внутрь ТЦ и поднимитесь на эскалаторе или лифте на 2-й этаж — ресторан «Фрунзе» ждёт вас!" }
  ];

  return (
    <section id="contacts" className="py-20 bg-transparent border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            Как нас найти
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white text-glow-white">
            Контакты и Локация
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded"></div>
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Мы находимся в Чертаново, прямо у выхода из метро Южная. Ждем вас в гости всей семьей!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          {/* Left: Contact Info & Metro Walkthrough */}
          <div className="lg:col-span-6 space-y-8 text-left flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white text-glow-white">Контакты</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="flex gap-3.5">
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 h-11 w-11 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 font-mono">Бронь и информация</p>
                    <a href={`tel:${REST_INFO.phone}`} className="text-sm font-semibold text-white hover:text-amber-400 transition-colors block mt-0.5">
                      {REST_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3.5">
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 h-11 w-11 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 font-mono">Электронная почта</p>
                    <a href={`mailto:${REST_INFO.email}`} className="text-sm font-semibold text-white hover:text-amber-400 transition-colors block mt-0.5">
                      {REST_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3.5">
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 h-11 w-11 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 font-mono">Режим работы</p>
                    <p className="text-sm font-semibold text-white block mt-0.5">
                      {REST_INFO.hours}
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-3.5">
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 h-11 w-11 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 font-mono">Наш адрес в Москве</p>
                    <p className="text-sm font-semibold text-white block mt-0.5 leading-snug">
                      Москва, ул. Днепропетровская, д. 2, ТРЦ «Глобал Сити», 2 этаж
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Metro directions */}
            <div className="bg-white/[0.04] p-6 rounded-2xl border border-white/10 space-y-4 backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#808080] text-white flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">
                  9
                </div>
                <h4 className="font-serif font-bold text-white text-base">Как дойти пешком от м. Южная:</h4>
              </div>

              <div className="space-y-3">
                {directions.map((item) => (
                  <div key={item.step} className="flex gap-3 text-xs leading-relaxed font-light">
                    <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center font-mono font-bold shrink-0 text-[10px] mt-0.5">
                      {item.step}
                    </span>
                    <span className="text-stone-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Map Simulation & Navigation triggers */}
          <div className="lg:col-span-6 bg-white/[0.04] backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between h-full relative p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex-1 rounded-2xl border border-white/10 overflow-hidden relative min-h-[250px] bg-stone-950 group">
              <img
                src={facadeSignImg}
                alt="Здание ТРЦ Глобал Сити - Ресторан Фрунзе"
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-stone-950/10" />
              {/* Custom schematic mockup map styled beautiful */}
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center space-y-4 z-10">
                <div className="absolute top-4 left-4 bg-[#180d0a]/90 backdrop-blur-sm border border-white/10 py-1.5 px-3 rounded-lg flex items-center gap-2 text-xs font-semibold text-white">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
                  ТРЦ «Глобал Сити» (2-й этаж)
                </div>

                <div className="p-4 bg-amber-500 text-stone-950 rounded-full shadow-lg border border-amber-400/20">
                  <Navigation size={32} className="animate-bounce" />
                </div>
                <div className="space-y-1 z-10">
                  <h4 className="font-serif text-lg font-bold text-white text-glow-white">Ресторан «Фрунзе»</h4>
                  <p className="text-[11px] text-stone-300 font-light">ул. Днепропетровская, д. 2, Москва</p>
                </div>
              </div>
            </div>

            {/* Navigation links */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 text-center">Открыть координаты в навигаторе:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href="https://yandex.ru/maps/?text=Москва Днепропетровская 2 ТРЦ Глобал Сити Ресторан Фрунзе"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#fc3f1d] hover:bg-[#fc3f1d]/90 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#fc3f1d]/10"
                >
                  <ExternalLink size={13} />
                  Яндекс Карты
                </a>
                <a
                  href="https://2gis.ru/moscow/search/%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD%20%D0%A4%D1%80%D1%83%D0%BD%D0%B7%D0%B5%20%D0%94%D0%BD%D0%B5%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2ca84a] hover:bg-[#2ca84a]/90 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#2ca84a]/10"
                >
                  <ExternalLink size={13} />
                  2ГИС
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Restaurant+Frunze+Dnepropetrovskaya+2+Moscow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/15 text-white border border-white/10 font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
