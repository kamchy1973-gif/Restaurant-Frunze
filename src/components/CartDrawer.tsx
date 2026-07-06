import { useState, useMemo, FormEvent } from "react";
import { X, Trash2, ShoppingBag, Plus, Minus, Send, CheckCircle2, ChevronRight, Truck, MapPin } from "lucide-react";
import { CartItem, MenuItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddItem: (item: MenuItem) => void;
  onRemoveItem: (item: MenuItem) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onAddItem,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  }, [cart]);

  const deliveryPrice = deliveryMethod === "delivery" && subtotal < 1500 ? 250 : 0;
  const totalPrice = subtotal + deliveryPrice;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || (deliveryMethod === "delivery" && !address)) return;

    // Simulate placing order
    const randomId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(randomId);
    setIsOrdered(true);
    
    // Clear cart in parent
    setTimeout(() => {
      onClearCart();
    }, 100);
  };

  const handleReset = () => {
    setIsOrdered(false);
    setCheckoutMode(false);
    setName("");
    setPhone("");
    setAddress("");
    setComment("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
      ></div>

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#180d0a]/95 backdrop-blur-2xl shadow-3xl flex flex-col h-full border-l border-white/10">
          {/* Header */}
          <div className="bg-white/[0.04] text-white px-6 py-5 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-amber-500" />
              <h3 className="font-serif text-lg font-bold tracking-wide text-glow-white">Ваш заказ Фрунзе</h3>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body content */}
          <div className="flex-1 overflow-y-auto p-6 bg-transparent custom-scrollbar">
            {isOrdered ? (
              // Order placement Success State
              <div className="text-center py-12 space-y-6 flex flex-col items-center justify-center h-full max-w-xs mx-auto">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 size={36} />
                </div>
                <div className="space-y-2 text-center">
                  <h4 className="font-serif text-2xl font-bold text-white text-glow-white">Заказ оформлен!</h4>
                  <p className="text-xs text-stone-400 font-light">
                    Номер заказа: <span className="font-mono font-bold text-amber-400">{orderId}</span>
                  </p>
                </div>
                <div className="bg-white/[0.04] border border-white/10 p-4 rounded-xl text-xs space-y-2 text-left w-full shadow-2xl">
                  <p className="font-semibold text-white text-glow-white text-center border-b border-white/5 pb-1.5">Детали доставки:</p>
                  <p>• <span className="font-medium text-stone-300">Имя:</span> {name}</p>
                  <p>• <span className="font-medium text-stone-300">Телефон:</span> {phone}</p>
                  {deliveryMethod === "delivery" ? (
                    <p>• <span className="font-medium text-stone-300">Адрес:</span> {address}</p>
                  ) : (
                    <p>• <span className="font-medium text-stone-300">Получение:</span> Самовывоз, ТРЦ Глобал Сити</p>
                  )}
                  <p className="text-[10px] text-stone-400 mt-2 italic text-center pt-1 border-t border-dashed border-white/10">
                    Наш администратор перезвонит вам через пару минут для подтверждения заказа.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-amber-500/10"
                >
                  Вернуться на сайт
                </button>
              </div>
            ) : cart.length === 0 ? (
              // Empty Cart State
              <div className="text-center py-20 flex flex-col items-center justify-center h-full space-y-4">
                <ShoppingBag size={48} className="text-stone-500 stroke-[1.5]" />
                <p className="text-stone-300 text-sm font-light">Ваша корзина пуста</p>
                <p className="text-[11px] text-stone-400 max-w-xs leading-relaxed font-light">
                  Добавляйте блюда из нашего меню (плов, шашлык, самсу), чтобы собрать аппетитный заказ для доставки на дом или самовывоза.
                </p>
                <button
                  onClick={onClose}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-colors cursor-pointer shadow-lg shadow-amber-500/10"
                >
                  Перейти к меню
                </button>
              </div>
            ) : !checkoutMode ? (
              // Cart items review list
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-xs font-mono text-stone-400">{cart.length} наименований</span>
                  <button
                    onClick={onClearCart}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={13} />
                    Очистить все
                  </button>
                </div>

                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex items-center gap-4 bg-white/[0.04] p-3.5 rounded-2xl border border-white/10 shadow-xl"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 object-cover rounded-xl shrink-0 bg-white/5"
                      />
                      <div className="flex-1 text-left min-w-0">
                        <h4 className="text-xs font-bold text-white text-glow-white truncate leading-snug">
                          {item.menuItem.name}
                        </h4>
                        <p className="text-[10px] text-stone-400 font-mono mt-0.5">{item.menuItem.weight}</p>
                        <p className="text-xs font-serif font-bold text-amber-400 font-mono mt-1">
                          {item.menuItem.price * item.quantity} ₽
                        </p>
                      </div>

                      {/* Quantity Controller */}
                      <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10 shrink-0">
                        <button
                          onClick={() => onRemoveItem(item.menuItem)}
                          className="p-1 text-stone-300 hover:text-rose-400 hover:bg-white/10 rounded transition-colors cursor-pointer"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="px-2 text-xs font-bold font-mono text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onAddItem(item.menuItem)}
                          className="p-1 text-stone-300 hover:text-amber-400 hover:bg-white/10 rounded transition-colors cursor-pointer"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Checkout form View
              <form onSubmit={handleCheckoutSubmit} className="space-y-5 text-left">
                <button
                  type="button"
                  onClick={() => setCheckoutMode(false)}
                  className="text-xs text-stone-400 hover:text-white font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  ← Вернуться к корзине
                </button>

                <h4 className="font-serif text-lg font-bold text-white text-glow-white border-b border-white/5 pb-2">
                  Оформление доставки / самовывоза
                </h4>

                {/* Delivery Method Choice */}
                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("delivery")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      deliveryMethod === "delivery"
                        ? "bg-amber-500 border-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/10"
                        : "bg-white/5 border-white/10 text-stone-300 hover:bg-white/10"
                    }`}
                  >
                    <Truck size={14} />
                    Доставка на дом
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      deliveryMethod === "pickup"
                        ? "bg-amber-500 border-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/10"
                        : "bg-white/5 border-white/10 text-stone-300 hover:bg-white/10"
                    }`}
                  >
                    <MapPin size={14} />
                    Самовывоз из ТРЦ
                  </button>
                </div>

                {/* Fields */}
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-stone-400">Ваше имя *</label>
                    <input
                      type="text"
                      placeholder="Иван"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-stone-400">Номер телефона *</label>
                    <input
                      type="tel"
                      placeholder="+7 (999) 123-45-67"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors"
                    />
                  </div>

                  {deliveryMethod === "delivery" && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-stone-400">Адрес доставки в Москве *</label>
                      <input
                        type="text"
                        placeholder="Улица, дом, квартира, подъезд, этаж"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors"
                      />
                      <span className="text-[10px] text-stone-400 font-light block leading-relaxed mt-1">
                        * Бесплатная доставка по району Чертаново от 1500 рублей. По остальной Москве доставка осуществляется сервисами-партнерами.
                      </span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-stone-400">Комментарий к заказу (необязательно)</label>
                    <textarea
                      placeholder="Количество приборов, бесконтактная доставка, пожелания бренд-шефу..."
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors resize-none"
                    />
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Footer - prices and checkout CTA button */}
          {!isOrdered && cart.length > 0 && (
            <div className="p-6 border-t border-white/5 bg-[#180d0a]/95 backdrop-blur-2xl space-y-4 shadow-2xl">
              <div className="space-y-2 text-xs text-stone-300 font-light text-left">
                <div className="flex justify-between">
                  <span>Подытог:</span>
                  <span className="font-mono">{subtotal} ₽</span>
                </div>
                {deliveryMethod === "delivery" && (
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Доставка:</span>
                    <span className="font-mono">{deliveryPrice === 0 ? "Бесплатно" : `${deliveryPrice} ₽`}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-white pt-1">
                  <span>Общая сумма:</span>
                  <span className="font-serif text-lg text-amber-400 text-glow-amber font-mono">{totalPrice} ₽</span>
                </div>
              </div>

              {!checkoutMode ? (
                <button
                  onClick={() => setCheckoutMode(true)}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/10"
                >
                  Перейти к оформлению
                  <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  onClick={handleCheckoutSubmit}
                  disabled={!name || !phone || (deliveryMethod === "delivery" && !address)}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 rounded-xl text-xs uppercase tracking-wider transition-colors disabled:bg-white/5 disabled:text-stone-500 cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/10"
                >
                  <Send size={13} />
                  Подтвердить и отправить заказ
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
