import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import banquetHallImg from "../assets/images/restaurant_banquet_hall_1783075880639.jpg";
import facadeSignImg from "../assets/images/restaurant_facade_real_1783083804865.jpg";
import interiorCozyImg from "../assets/images/restaurant_interior_cozy_1783076727773.jpg";
import foodPlatterImg from "../assets/images/restaurant_food_platter_1783076741137.jpg";
import festiveTableImg from "../assets/images/restaurant_festive_table_1783076755043.jpg";
import birthdaySetupImg from "../assets/images/restaurant_birthday_setup_1783082929700.jpg";
import dessertMenuImg from "../assets/images/restaurant_dessert_menu_1783083167855.jpg";
import vipHallImg from "../assets/images/restaurant_vip_hall_table_1783083446376.jpg";
import kidsCornerImg from "../assets/images/restaurant_kids_corner_1783083595715.jpg";
import yellowBoothImg from "../assets/images/restaurant_yellow_booth_1783084356843.jpg";
import vipCabinImg from "../assets/images/restaurant_vip_cabin_table_1783084490788.jpg";
import karaokeImg from "../assets/images/restaurant_karaoke_room_1783084954127.jpg";

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: "all" | "interior" | "dishes" | "banquets";
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-int-karaoke-hall",
    title: "Профессиональный Караоке VIP-зал",
    description: "Премиальный караоке-зал с безупречным звуком, новейшей акустической системой, роскошными бархатными диванами и динамичной LED-подсветкой для музыкальных вечеров.",
    category: "banquets",
    image: karaokeImg
  },
  {
    id: "gal-banq-vip-cabin",
    title: "Элитная VIP-кабина",
    description: "Эксклюзивная закрытая кабина с большим U-образным банкетным столом, роскошной рельефной отделкой стен в глубоком сапфировом цвете и кольцевыми люстрами.",
    category: "banquets",
    image: vipCabinImg
  },
  {
    id: "gal-int-yellow-booth",
    title: "Уютная VIP-кабина",
    description: "Мягкие и невероятно комфортные диваны солнечного горчичного оттенка, традиционный восточный ковер на стильной реечной перегородке и волшебное сияние гирлянд для душевного вечера.",
    category: "interior",
    image: yellowBoothImg
  },
  {
    id: "gal-int-kids-corner",
    title: "Детский игровой уголок",
    description: "Уютная и безопасная детская зона с мягким зеленым покрытием, множеством развивающих игрушек, телевизором и сказочным сиянием гирлянд для наших самых маленьких гостей.",
    category: "interior",
    image: kidsCornerImg
  },
  {
    id: "gal-banq-vip-hall",
    title: "Роскошный VIP-зал",
    description: "Уютный и обособленный VIP-зал с мягкой диванной зоной, изысканной сервировкой и богатым банкетным столом с традиционными среднеазиатскими угощениями.",
    category: "banquets",
    image: vipHallImg
  },
  {
    id: "gal-dish-dessert",
    title: "Фирменный десерт и коктейль",
    description: "Восхитительный шоколадно-карамельный торт с орехами и фирменный ягодный напиток с видом на меню нашего ресторана.",
    category: "dishes",
    image: dessertMenuImg
  },
  {
    id: "gal-banq-birthday",
    title: "Праздничная VIP-зона",
    description: "Эксклюзивное оформление для празднования Дня рождения с бархатными красными портьерами, гигантским праздничным бантом и теплыми сияющими гирляндами.",
    category: "banquets",
    image: birthdaySetupImg
  },
  {
    id: "gal-int-cozy",
    title: "Атмосфера главного зала",
    description: "Современные бирюзовые и лазурные диваны, изысканные столы и великолепный дизайн с пересекающимися геометрическими LED-линиями на потолке.",
    category: "interior",
    image: interiorCozyImg
  },
  {
    id: "gal-dish-platter",
    title: "Ассорти фирменных шашлыков",
    description: "Сочное мясо на углях, ароматный люля-кебаб, рассыпчатый рис и свежая зелень — идеальная подача для дружной компании.",
    category: "dishes",
    image: foodPlatterImg
  },
  {
    id: "gal-banq-festive",
    title: "Праздничная сервировка столов",
    description: "Элегантное торжественное оформление длинных столов с яркими акцентами под сияющим футуристическим небом.",
    category: "banquets",
    image: festiveTableImg
  },
  {
    id: "gal-ext-facade",
    title: "Фирменный фасад ресторана",
    description: "Внешний фасад ресторана «Фрунзе» — гостеприимный маяк вкуса и уюта у метро Южная.",
    category: "interior",
    image: facadeSignImg
  },
  {
    id: "gal-banq-4",
    title: "Атмосфера торжества",
    description: "Просторный праздничный зал с ультрасовременной геометрической подсветкой и изысканной банкетной рассадкой.",
    category: "banquets",
    image: banquetHallImg
  },
  {
    id: "gal-int-5",
    title: "Главный зал (банкетный вид)",
    description: "Величественная атмосфера торжества в современном лофт-дизайне с элементами живой зелени.",
    category: "interior",
    image: banquetHallImg
  },
  {
    id: "gal-int-1",
    title: "Уютный VIP-зал",
    description: "Гармоничный синтез современного лофт-стиля и традиционного восточного колорита.",
    category: "interior",
    image: "https://avatars.mds.yandex.net/get-altay/10398684/2a0000018f430a618ebcae7f45c27bf8ca4d/XXL"
  },
  {
    id: "gal-int-2",
    title: "Мягкие диванные зоны",
    description: "Комфортное уединение, мягкий бархат, ковры ручной работы и теплое точечное освещение.",
    category: "interior",
    image: "https://avatars.mds.yandex.net/get-altay/11463131/2a0000018eceb886d26732efca87db8c21bf/XXL"
  },
  {
    id: "gal-int-3",
    title: "Главный зал ресторана",
    description: "Просторное светлое пространство с резным деревом ручной работы и восточной эстетикой.",
    category: "interior",
    image: "https://avatars.mds.yandex.net/get-altay/10634207/2a0000018f43054178bcbb87268d87efda5e/XXL"
  },
  {
    id: "gal-int-4",
    title: "Теплая атмосфера уюта",
    description: "Идеальная обстановка для романтических свиданий, семейных встреч и дружеских посиделок.",
    category: "interior",
    image: "https://avatars.mds.yandex.net/get-altay/9973214/2a0000018b3ff5be5ffbbfe4f05814bfb2fe/XXL"
  },
  {
    id: "gal-dish-1",
    title: "Праздничный плов «Фрунзе»",
    description: "Настоящий узбекский плов из риса Лазер, фермерской баранины и желтой моркови.",
    category: "dishes",
    image: "https://images.unsplash.com/photo-1626804475315-9644b37a2fc4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-dish-2",
    title: "Свежая выпечка из тандыра",
    description: "Традиционная треугольная самса и хрустящие ароматные лепешки с пылу с жару.",
    category: "dishes",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-dish-3",
    title: "Шашлык из каре ягненка",
    description: "Нежное мясо на косточке, замаринованное в кавказских травах и обжаренное на березовых углях.",
    category: "dishes",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-dish-4",
    title: "Манты ручной лепки",
    description: "Тончайшее тесто и сочная начинка из рубленого мяса со специями и луком.",
    category: "dishes",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-dish-5",
    title: "Уйгурский коронный лагман",
    description: "Тянутая лапша собственного приготовления в насыщенном бульоне со свежими овощами.",
    category: "dishes",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-banq-1",
    title: "Банкетная сервировка",
    description: "Изысканное оформление праздничного стола для юбилея, свадьбы или корпоратива.",
    category: "banquets",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-banq-2",
    title: "Корпоративы и праздники",
    description: "Профессиональный звук, свет и праздничная атмосфера для масштабных торжеств.",
    category: "banquets",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-banq-3",
    title: "Музыкальная программа",
    description: "Каждые выходные гостей радует живой вокал, саксофон и чарующие восточные ритмы.",
    category: "banquets",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<"all" | "interior" | "dishes" | "banquets">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeTab === "all" || item.category === activeTab
  );

  const tabs = [
    { id: "all", label: "Все фото" },
    { id: "interior", label: "Интерьер" },
    { id: "dishes", label: "Кухня и Блюда" },
    { id: "banquets", label: "События и Банкеты" }
  ];

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#110705] to-[#180d0a]">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-amber-950/20 rounded-full blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] bg-red-950/10 rounded-full blur-[130px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Title */}
        <div className="space-y-3 mb-14">
          <div className="flex items-center justify-center gap-2 text-amber-500 font-medium text-xs uppercase tracking-widest">
            <ImageIcon size={14} className="animate-pulse" />
            Галерея Ресторана
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white text-glow-white">
            Атмосфера <span className="text-amber-500 italic font-light text-glow">Фрунзе</span>
          </h2>
          <p className="text-stone-400 text-sm max-w-xl mx-auto font-light leading-relaxed">
            Погрузитесь в восточную сказку. Взгляните на детали нашего интерьера, мастерскую подачу блюд из тандыра и незабываемые праздничные события.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeTab === tab.id
                  ? "bg-amber-500 text-stone-950 border-amber-500 shadow-lg shadow-amber-500/10"
                  : "bg-white/5 text-stone-300 hover:text-white border-white/5 hover:border-white/10 hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Photogrid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900/40 border border-white/5 cursor-pointer shadow-lg hover:shadow-2xl hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1.5"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-100"
                />

                {/* Subtle overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>

                {/* Info Overlay (slides up on hover) */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-left">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <h3 className="font-serif text-lg font-bold text-white tracking-wide flex items-center gap-2 group-hover:text-amber-400 transition-colors">
                      {item.title}
                      <Eye size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-amber-400 shrink-0" />
                    </h3>
                    <p className="text-stone-300 text-xs font-light mt-1.5 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Category tag badge */}
                <span className="absolute top-4 left-4 bg-stone-950/85 backdrop-blur-md text-[10px] font-bold text-amber-400/90 tracking-widest uppercase px-3 py-1.5 rounded-lg border border-white/5">
                  {item.category === "interior" ? "Интерьер" : item.category === "dishes" ? "Кухня" : "Банкеты"}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 2GIS / Yandex Photos CTA Integration */}
        <div className="max-w-2xl mx-auto bg-[#1f120e]/60 border border-white/5 rounded-3xl p-6 sm:p-8 backdrop-blur-xl space-y-5">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide">
            Хотите увидеть еще больше живых фотографий гостей?
          </h3>
          <p className="text-xs text-stone-400 leading-relaxed font-light">
            Наши гости ежедневно выкладывают сотни реальных снимков, селфи, банкетных видеороликов и отзывов на картах 2ГИС и Яндекс. Переходите на официальные карточки ресторана, чтобы увидеть полный фотоархив!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="https://2gis.ru/moscow/search/%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD%20%D0%A4%D1%80%D1%83%D0%BD%D0%B7%D0%B5%20%D0%94%D0%BD%D0%B5%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%202"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#2ca84a] hover:bg-[#2ca84a]/90 text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#2ca84a]/10"
            >
              <ExternalLink size={14} />
              Все фото на 2ГИС
            </a>
            <a
              href="https://yandex.ru/maps/?text=Москва Днепропетровская 2 ТРЦ Глобал Сити Ресторан Фрунзе"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#fc3f1d] hover:bg-[#fc3f1d]/90 text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#fc3f1d]/10"
            >
              <ExternalLink size={14} />
              Все фото на Яндекс Картах
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Lightbox / Modal Carousel */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          >
            {/* Top Bar with actions */}
            <div className="absolute top-0 inset-x-0 h-16 flex items-center justify-between px-6 bg-gradient-to-b from-stone-950 to-transparent">
              <span className="text-stone-400 font-mono text-xs">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer border border-white/5"
              >
                <X size={18} />
              </button>
            </div>

            {/* Left navigation arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-stone-900/60 hover:bg-stone-800 border border-white/5 hover:border-amber-500/20 text-white hover:text-amber-400 transition-all cursor-pointer z-10 hidden sm:block shadow-2xl"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Right navigation arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-stone-900/60 hover:bg-stone-800 border border-white/5 hover:border-amber-500/20 text-white hover:text-amber-400 transition-all cursor-pointer z-10 hidden sm:block shadow-2xl"
            >
              <ChevronRight size={22} />
            </button>

            {/* Middle Container for Image and Details */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center justify-center gap-5"
            >
              <div className="relative aspect-[4/3] max-h-[65vh] rounded-2xl overflow-hidden border border-white/10 bg-stone-950 shadow-2xl">
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Caption details below photo */}
              <div className="text-center space-y-1.5 max-w-xl px-4 mt-2">
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide text-glow-white">
                  {filteredItems[lightboxIndex].title}
                </h4>
                <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
                  {filteredItems[lightboxIndex].description}
                </p>
                <div className="pt-2 flex justify-center gap-4 sm:hidden">
                  <button
                    onClick={handlePrev}
                    className="px-4 py-2 rounded-lg bg-white/5 text-stone-300 font-semibold text-xs flex items-center gap-1 border border-white/5"
                  >
                    <ChevronLeft size={16} /> Назад
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 rounded-lg bg-white/5 text-stone-300 font-semibold text-xs flex items-center gap-1 border border-white/5"
                  >
                    Вперед <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
