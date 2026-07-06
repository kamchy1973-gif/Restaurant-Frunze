import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Calendar, Phone, Clock, Sparkles } from "lucide-react";
import { REST_INFO } from "../data";
import Logo from "./Logo";

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onOpenChatBot: () => void;
}

export default function Navbar({
  activeSection,
  onSectionChange,
  cartCount,
  onOpenCart,
  onOpenBooking,
  onOpenChatBot,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Главная" },
    { id: "menu", label: "Меню" },
    { id: "gallery", label: "Галерея" },
    { id: "banquet", label: "Банкеты" },
    { id: "reviews", label: "Отзывы" },
    { id: "contacts", label: "Контакты" },
  ];

  const handleLinkClick = (id: string) => {
    onSectionChange(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Banner (Desktop only) */}
      <div className="hidden lg:block bg-[#110705]/95 text-amber-200/80 border-b border-white/5 text-xs py-2.5 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Phone size={13} className="text-amber-500" />
              <a href={`tel:${REST_INFO.phone}`} className="hover:text-amber-400 transition-colors">
                {REST_INFO.phone}
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-amber-500" />
              {REST_INFO.hours}
            </span>
          </div>
          <div className="font-light tracking-wide text-stone-400">
            Москва, м. Южная, ТРЦ «Глобал Сити» (2 этаж)
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        id="app-navbar"
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#180d0a]/80 backdrop-blur-lg py-3 shadow-2xl border-white/10"
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick("hero")}
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <Logo size="xs" className="hover:scale-105 transition-all duration-300" />
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm tracking-wide transition-all py-1.5 border-b-2 cursor-pointer font-medium ${
                  activeSection === link.id
                    ? "text-amber-400 border-amber-500 font-semibold"
                    : "text-stone-300 hover:text-white border-transparent hover:border-white/20"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Assistant Button */}
            <button
              id="navbar-ai-chat-btn"
              onClick={onOpenChatBot}
              className="hidden md:flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-amber-300 border border-amber-500/15 text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-xl transition-all cursor-pointer shadow-md active:scale-95 group/navai"
              title="Открыть виртуальный помощник Фрунзе"
            >
              <Sparkles size={13} className="text-amber-400 group-hover/navai:scale-110 transition-transform" />
              ИИ-Ассистент
            </button>

            {/* Cart Button */}
            <button
              id="navbar-cart-btn"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer group text-stone-200"
              title="Открыть корзину заказа"
            >
              <ShoppingBag size={21} className="group-hover:text-amber-400 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-[#110705] text-[10px] font-bold font-mono h-5 w-5 rounded-full flex items-center justify-center border-2 border-[#110705] animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Reservation Button */}
            <button
              id="navbar-booking-btn"
              onClick={onOpenBooking}
              className="hidden sm:flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-95"
            >
              <Calendar size={14} className="text-stone-950" />
              Бронь стола
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden text-stone-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#180d0a]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-6 px-6 space-y-5 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left text-base py-1 font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-amber-400 font-bold"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold uppercase tracking-wider py-3 rounded-xl transition-all cursor-pointer shadow-md"
                >
                  <Calendar size={16} />
                  Забронировать стол
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenChatBot();
                  }}
                  className="flex items-center justify-center gap-2 bg-white/5 border border-amber-500/20 text-amber-300 hover:bg-white/10 text-sm font-bold uppercase tracking-wider py-3 rounded-xl transition-all cursor-pointer shadow-md"
                >
                  <Sparkles size={16} className="text-amber-400" />
                  Спросить ИИ-помощника
                </button>
                <div className="flex items-center justify-center gap-6 text-xs text-stone-400 pt-1 font-light">
                  <span>{REST_INFO.phone}</span>
                  <span>{REST_INFO.hours}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
