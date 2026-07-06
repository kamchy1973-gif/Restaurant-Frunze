import { useState, useMemo } from "react";
import { Search, Flame, Leaf, Award, Flame as SpiceIcon, ShoppingBag, Plus, Minus } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";

interface MenuSectionProps {
  onAddItemToCart: (item: MenuItem) => void;
  cartItems: { [id: string]: number };
  onRemoveItemFromCart: (item: MenuItem) => void;
}

export default function MenuSection({
  onAddItemToCart,
  cartItems,
  onRemoveItemFromCart,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "Все блюда" },
    { id: "appetizers", label: "Салаты и Закуски" },
    { id: "soups", label: "Наваристые Супы" },
    { id: "mains", label: "Горячие Блюда" },
    { id: "kebabs", label: "Шашлык на Углях" },
    { id: "bakery", label: "Тандыр и Выпечка" },
    { id: "desserts", label: "Восточные Сладости" },
    { id: "beverages", label: "Напитки" },
  ];

  const dietaryFilters = [
    { id: "all", label: "Все меню", icon: null },
    { id: "Шеф-выбор", label: "Выбор Шефа", icon: <Award size={14} className="text-amber-500 animate-pulse" /> },
    { id: "Популярное", label: "Популярное", icon: <Flame size={14} className="text-orange-500" /> },
    { id: "Вегетарианское", label: "Вегетарианское", icon: <Leaf size={14} className="text-emerald-500" /> },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
      
      // Search query filter
      const searchMatch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Special tag filter (Chef choice, Vegetarian, Popular)
      const filterMatch =
        activeFilter === "all" || (item.tags && item.tags.includes(activeFilter as any));

      return categoryMatch && searchMatch && filterMatch;
    });
  }, [selectedCategory, searchQuery, activeFilter]);

  return (
    <section id="menu" className="py-20 bg-transparent border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title / Intro */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            Изысканный вкус Востока
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white text-glow-white">
            Наше Коронное Меню
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded"></div>
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Каждое наше блюдо готовится по старинным среднеазиатским и кавказским рецептам халяль. Специи мы привозим напрямую из Самарканда и Бишкека.
          </p>
        </div>

        {/* Search & Tags Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/5">
          {/* Tag Filter row */}
          <div className="flex flex-wrap items-center gap-1.5 order-2 md:order-1">
            {dietaryFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl border transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-amber-500 border-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/20"
                    : "bg-white/5 border-white/10 text-stone-300 hover:border-white/20 hover:bg-white/10"
                }`}
              >
                {f.icon}
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative order-1 md:order-2 w-full md:w-80">
            <input
              type="text"
              placeholder="Поиск блюда (например, плов)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors shadow-sm"
            />
            <Search size={16} className="absolute left-3.5 top-3.5 text-stone-400" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap text-xs font-semibold px-5 py-3 rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/25"
                  : "bg-white/5 border border-white/10 text-stone-300 hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid List */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => {
              const qty = cartItems[item.id] || 0;
              return (
                <div
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className="bg-white/[0.04] backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-amber-500/30 shadow-2xl transition-all duration-300 flex flex-col group"
                >
                  {/* Item Image with Badges */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-white/5">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {/* Item Tags overlay */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white shadow-sm flex items-center gap-1 ${
                              tag === "Шеф-выбор"
                                ? "bg-gradient-to-r from-amber-600 to-yellow-500"
                                : tag === "Популярное"
                                ? "bg-gradient-to-r from-orange-600 to-red-500"
                                : tag === "Вегетарианское"
                                ? "bg-gradient-to-r from-emerald-600 to-emerald-500"
                                : "bg-gradient-to-r from-blue-600 to-blue-500"
                            }`}
                          >
                            {tag === "Шеф-выбор" && <Award size={10} />}
                            {tag === "Популярное" && <Flame size={10} />}
                            {tag === "Вегетарианское" && <Leaf size={10} />}
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Weight badge */}
                    <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white font-mono text-[10px] px-2.5 py-1 rounded-lg">
                      {item.weight}
                    </span>
                  </div>

                  {/* Item Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-bold text-white leading-snug group-hover:text-amber-400 transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-serif text-xl font-bold text-amber-400 shrink-0 text-glow">
                          {item.price} ₽
                        </span>
                      </div>
                      <p className="text-xs text-stone-300 font-light leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-stone-400 font-mono">
                        {item.calories ? `${item.calories} ккал` : ""}
                      </span>

                      {/* Add-to-cart Controller */}
                      {qty > 0 ? (
                        <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/10">
                          <button
                            onClick={() => onRemoveItemFromCart(item)}
                            className="p-1.5 text-stone-300 hover:text-rose-500 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3.5 text-xs font-bold font-mono text-white">
                            {qty}
                          </span>
                          <button
                            onClick={() => onAddItemToCart(item)}
                            className="p-1.5 text-stone-300 hover:text-amber-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddItemToCart(item)}
                          className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-[#110705] text-xs font-semibold py-2.5 px-4 rounded-xl border border-amber-500/20 hover:border-transparent transition-all cursor-pointer"
                        >
                          <ShoppingBag size={13} />
                          В корзину
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 max-w-md mx-auto space-y-4">
            <p className="text-stone-300 text-lg">Блюд не найдено</p>
            <p className="text-xs text-stone-400 font-light">
              Попробуйте ввести другой поисковый запрос или сбросить фильтры категорий.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setActiveFilter("all");
              }}
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors"
            >
              Сбросить все фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
