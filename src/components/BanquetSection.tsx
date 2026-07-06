import { useState, useMemo, FormEvent } from "react";
import { BANQUET_PACKAGES } from "../data";
import { Calculator, CheckCircle2, Check, Sparkles, Send } from "lucide-react";
import banquetHallImg from "../assets/images/restaurant_banquet_hall_1783075880639.jpg";
import festiveTableImg from "../assets/images/restaurant_festive_table_1783076755043.jpg";
import birthdaySetupImg from "../assets/images/restaurant_birthday_setup_1783082929700.jpg";
import vipHallImg from "../assets/images/restaurant_vip_hall_table_1783083446376.jpg";
import vipCabinImg from "../assets/images/restaurant_vip_cabin_table_1783084490788.jpg";
import karaokeImg from "../assets/images/restaurant_karaoke_room_1783084954127.jpg";

export default function BanquetSection() {
  const [guestCount, setGuestCount] = useState(30);
  const [selectedPackageId, setSelectedPackageId] = useState("prem");
  const [addons, setAddons] = useState<{ id: string; name: string; price: number; selected: boolean }[]>([
    { id: "show", name: "Шоу-подача барашка от бренд-шефа (с огнем)", price: 20000, selected: false },
    { id: "decor", name: "Праздничный декор столов и фотозона", price: 15000, selected: false },
    { id: "dj", name: "Профессиональный ведущий и DJ (5 часов)", price: 40000, selected: false },
    { id: "karaoke", name: "Караоке-система и световое шоу в VIP", price: 12000, selected: false },
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const activePackage = BANQUET_PACKAGES.find(p => p.id === selectedPackageId) || BANQUET_PACKAGES[1];

  const toggleAddon = (id: string) => {
    setAddons(prev =>
      prev.map(a => (a.id === id ? { ...a, selected: !a.selected } : a))
    );
  };

  const totals = useMemo(() => {
    const foodCost = guestCount * activePackage.price;
    const addonsCost = addons.reduce((sum, a) => sum + (a.selected ? a.price : 0), 0);
    const total = foodCost + addonsCost;
    return {
      foodCost,
      addonsCost,
      total,
    };
  }, [guestCount, activePackage, addons]);

  const handleRequestBanquet = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;
    setIsSubmitted(true);
  };

  return (
    <section id="banquet" className="py-20 bg-transparent border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            Торжества во Фрунзе
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white text-glow-white">
            Банкеты и Праздники
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded"></div>
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Отпразднуйте важное событие в нашей гостеприимной атмосфере. Мы принимаем заявки на свадьбы, юбилеи, корпоративы до 120 человек.
          </p>
        </div>

        {/* Atmosphere Photo Banners (Three-Column Grid on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Grand Banquet Hall */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={banquetHallImg}
              alt="Атмосфера торжественного зала Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Главный Зал
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Главный банкетный зал
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Дизайнерское оформление с уникальной футуристической подсветкой, роскошными изумрудными креслами и идеальной рассадкой до 120 гостей.
              </p>
            </div>
          </div>

          {/* Card 2: Cozy VIP Hall */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={vipHallImg}
              alt="Уютный VIP зал ресторана Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Обособленный VIP-зал
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Роскошный VIP-зал
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Эксклюзивный зал с мягкими диванами, изысканной восточной сервировкой и праздничным столом для уединенных торжеств и важных гостей.
              </p>
            </div>
          </div>

          {/* Card 3: Elite VIP Cabin */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={vipCabinImg}
              alt="Элитная VIP-кабина ресторана Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Закрытая VIP-кабина
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Элитная VIP-кабина
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Закрытая кабина с эксклюзивным U-образным столом, роскошными глубокими стенами с рельефной резьбой и футуристичными кольцевыми люстрами.
              </p>
            </div>
          </div>

          {/* Card 4: VIP Karaoke Hall */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={karaokeImg}
              alt="VIP Караоке-зал в ресторане Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Караоке VIP-зал
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Караоке-зал «Фрунзе»
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Роскошный зал с первоклассным профессиональным звуком, премиальными микрофонами, диванами из синего бархата и неоновой LED-подсветкой.
              </p>
            </div>
          </div>

          {/* Card 5: Birthday VIP Celebration Zone */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={birthdaySetupImg}
              alt="Оформление дня рождения в ресторане Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Дни Рождения
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Именинная VIP-зона
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Индивидуальное декорирование зоны торжества с ярким бантом, нарядными красными портьерами, гирляндами и фотозоной «Happy Birthday».
              </p>
            </div>
          </div>

          {/* Card 6: Festive Celebration Table */}
          <div className="relative rounded-3xl overflow-hidden h-80 sm:h-[350px] border border-white/10 group shadow-2xl">
            <img
              src={festiveTableImg}
              alt="Изысканная сервировка столов во Фрунзе"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left">
              <span className="bg-amber-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 inline-block">
                Сервировка & Декор
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 text-glow-white">
                Элегантное оформление
              </h3>
              <p className="text-[11px] text-stone-300 font-light leading-relaxed">
                Изысканная подготовка праздничных столов, индивидуальный декор, премиальная посуда и персональное внимание к каждому гостю.
              </p>
            </div>
          </div>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
          {BANQUET_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between border backdrop-blur-xl transition-all duration-300 relative overflow-hidden ${
                selectedPackageId === pkg.id
                  ? "bg-amber-500/10 text-white border-amber-500 shadow-xl shadow-amber-500/10 scale-[1.02]"
                  : "bg-white/[0.04] text-stone-200 border-white/10 hover:border-amber-500/30 hover:bg-white/[0.06]"
              }`}
            >
              {selectedPackageId === pkg.id && (
                <div className="absolute top-0 right-0 bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl flex items-center gap-1">
                  <Sparkles size={11} />
                  Выбранный пакет
                </div>
              )}

              <div className="space-y-6 text-left">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {pkg.name}
                  </h3>
                  <p className={`text-xs mt-2 font-light leading-relaxed ${
                    selectedPackageId === pkg.id ? "text-stone-300" : "text-stone-400"
                  }`}>
                    {pkg.description}
                  </p>
                </div>

                <div className="border-t border-b border-white/5 py-4 flex items-baseline gap-1.5">
                  <span className="text-3xl font-serif font-bold text-amber-400 text-glow">
                    {pkg.price} ₽
                  </span>
                  <span className="text-xs font-light text-stone-400">
                    / на персону
                  </span>
                </div>

                {/* Features list */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">В стоимость включено:</p>
                  <ul className="space-y-2.5">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-light text-stone-300">
                        <Check size={14} className="shrink-0 mt-0.5 text-amber-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setSelectedPackageId(pkg.id)}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all mt-8 cursor-pointer ${
                  selectedPackageId === pkg.id
                    ? "bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-md shadow-amber-500/20"
                    : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                }`}
              >
                Выбрать этот пакет
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Calculator Section */}
        <div className="bg-white/[0.04] backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
          {/* Controls column */}
          <div className="md:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-white text-glow-white flex items-center gap-2">
              <Calculator size={22} className="text-amber-500" />
              Калькулятор стоимости банкета
            </h3>
            <p className="text-xs text-stone-300 font-light">
              Выберите количество гостей и дополнительные услуги, чтобы рассчитать ориентировочный бюджет вашего торжества.
            </p>

            {/* Guest slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-stone-400">
                <span>Количество гостей</span>
                <span className="text-white font-bold font-mono text-sm bg-white/5 border border-white/10 px-3 py-1 rounded-lg">
                  {guestCount} чел.
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="120"
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-amber-500 bg-white/10 h-2 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                <span>минимум 10 чел.</span>
                <span>максимум 120 чел.</span>
              </div>
            </div>

            {/* Addons List */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Дополнительные услуги:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addons.map((add) => (
                  <button
                    key={add.id}
                    onClick={() => toggleAddon(add.id)}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer bg-white/5 ${
                      add.selected
                        ? "border-amber-500 ring-1 ring-amber-500 bg-amber-500/5"
                        : "border-white/10 hover:border-white/20 hover:bg-white/10"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      add.selected ? "bg-amber-500 border-amber-500 text-stone-950" : "border-white/20"
                    }`}>
                      {add.selected && <Check size={12} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-stone-200 leading-snug">{add.name}</p>
                      <p className="text-[10px] font-mono font-bold text-amber-400 mt-0.5">+{add.price.toLocaleString()} ₽</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Estimates and Contact Form column */}
          <div className="md:col-span-5 bg-white/[0.04] p-6 rounded-2xl border border-white/10 flex flex-col justify-between h-full space-y-6 shadow-2xl">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-4 my-auto">
                <CheckCircle2 size={54} className="text-amber-500 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-white">Заявка принята!</h4>
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  Наш банкетный менеджер уже рассчитывает меню под ваше событие ({guestCount} гостей) и свяжется с вами по указанному телефону в течение 15 минут.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setContactName("");
                    setContactPhone("");
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase cursor-pointer transition-colors"
                >
                  Сделать новый расчет
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestBanquet} className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-3 text-glow-white">
                  Предварительный расчет
                </h4>
                
                <div className="space-y-2 text-xs text-stone-300 font-light">
                  <div className="flex justify-between">
                    <span>Пакет «{activePackage.name}»:</span>
                    <span className="font-mono">{activePackage.price} ₽ × {guestCount}</span>
                  </div>
                  <div className="flex justify-between text-white font-semibold border-b border-white/5 pb-2">
                    <span>Стоимость меню:</span>
                    <span className="font-mono">{(guestCount * activePackage.price).toLocaleString()} ₽</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Дополнительные услуги:</span>
                    <span className="font-mono">
                      {addons.reduce((sum, a) => sum + (a.selected ? a.price : 0), 0).toLocaleString()} ₽
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-white pt-2">
                    <span>Общий бюджет:</span>
                    <span className="font-serif text-xl text-amber-400 text-glow">
                      {totals.total.toLocaleString()} ₽
                    </span>
                  </div>
                </div>

                {/* Contact information form */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    Получить полное меню и забронировать дату:
                  </p>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500 focus:bg-white/10"
                  />
                  <input
                    type="tel"
                    placeholder="Номер телефона"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500 focus:bg-white/10"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20"
                >
                  <Send size={12} />
                  Обсудить детали с менеджером
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
