import { useState, useEffect, FormEvent } from "react";
import { Calendar, Users, Clock, Compass, Check, Trash2, ShieldCheck, QrCode } from "lucide-react";
import { Booking, TableType } from "../types";

export default function BookingSection() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [tableType, setTableType] = useState<TableType>("standard");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comments, setComments] = useState("");
  const [bookingTicket, setBookingTicket] = useState<Booking | null>(null);

  // Load existing booking from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("frunze_booking");
    if (saved) {
      try {
        setBookingTicket(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const tableOptions = [
    {
      id: "standard" as TableType,
      name: "Общий зал",
      desc: "Уютный просторный зал с восточными коврами, живыми растениями и мягкими стульями. Идеально для ужина с близкими.",
      image: "https://avatars.mds.yandex.net/get-altay/10634207/2a0000018f43054178bcbb87268d87efda5e/XXL",
      price: "Без депозита"
    },
    {
      id: "booth" as TableType,
      name: "Мягкая кабина",
      desc: "Полузакрытая кабинка с глубокими мягкими диванами и подушками. Отличный выбор для романтических свиданий и долгих бесед.",
      image: "https://avatars.mds.yandex.net/get-altay/11463131/2a0000018eceb886d26732efca87db8c21bf/XXL",
      price: "Без депозита"
    },
    {
      id: "vip" as TableType,
      name: "VIP Кабинет",
      desc: "Полностью изолированные залы на 8–12 персон с собственным звуковым оборудованием и караоке. Для приватных банкетов.",
      image: "https://avatars.mds.yandex.net/get-altay/10398684/2a0000018f430a618ebcae7f45c27bf8ca4d/XXL",
      price: "Депозит 10 000 ₽"
    }
  ];

  const timeSlots = [
    "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!date || !time || !name || !phone) return;

    const newBooking: Booking = {
      id: `FR-${Math.floor(100000 + Math.random() * 900000)}`,
      date,
      time,
      guests,
      tableType,
      contactName: name,
      contactPhone: phone,
      comments,
      timestamp: new Date().toLocaleString(),
      status: "confirmed"
    };

    localStorage.setItem("frunze_booking", JSON.stringify(newBooking));
    setBookingTicket(newBooking);
  };

  const handleCancelBooking = () => {
    if (window.confirm("Вы уверены, что хотите отменить бронирование?")) {
      localStorage.removeItem("frunze_booking");
      setBookingTicket(null);
      // reset form
      setDate("");
      setTime("");
      setGuests(2);
      setTableType("standard");
      setName("");
      setPhone("");
      setComments("");
    }
  };

  return (
    <section id="booking" className="py-20 bg-transparent border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            Планируйте ваш визит
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white text-glow-white">
            Забронировать Столик
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded"></div>
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Забронируйте любимое место заранее. Для VIP-кабин и компании более 8 человек мы рекомендуем связаться с менеджером.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Active Reservation Ticket or Form Column */}
          <div className="lg:col-span-7 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl">
            {bookingTicket ? (
              // Booking Ticket View
              <div className="space-y-6 text-left">
                <div className="flex items-center gap-3 bg-amber-500/10 text-amber-200 p-4 rounded-2xl border border-amber-500/20">
                  <ShieldCheck size={24} className="text-amber-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm">Стол успешно забронирован!</h4>
                    <p className="text-xs text-stone-300 font-light mt-0.5">
                      Ждем вас в назначенное время. Мы также отправили СМС с деталями брони.
                    </p>
                  </div>
                </div>

                {/* Elegant Ticket Design */}
                <div className="relative bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                  {/* Decorative Ticket Punch Out Circles (matches background of the body) */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#110705] rounded-full border border-white/10 z-10"></div>
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#110705] rounded-full border border-white/10 z-10"></div>

                  {/* Top part */}
                  <div className="p-6 border-b border-dashed border-white/10 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-xl font-bold text-white tracking-wide">РЕСТОРАН ФРУНЗЕ</span>
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                        {bookingTicket.id}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                      <div>
                        <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider">Дата визита</p>
                        <p className="text-sm font-semibold text-white">{bookingTicket.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider">Время</p>
                        <p className="text-sm font-semibold text-white">{bookingTicket.time}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider">Гости</p>
                        <p className="text-sm font-semibold text-white">{bookingTicket.guests} чел.</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider">Зона размещения</p>
                        <p className="text-sm font-semibold text-white">
                          {bookingTicket.tableType === "standard"
                            ? "Общий зал"
                            : bookingTicket.tableType === "booth"
                            ? "Мягкая кабина"
                            : "VIP Кабинет"}
                        </p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider">Имя гостя</p>
                        <p className="text-sm font-semibold text-white">{bookingTicket.contactName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom part */}
                  <div className="p-6 flex flex-col sm:flex-row items-center gap-6 bg-white/[0.02]">
                    <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center shrink-0">
                      <QrCode size={80} className="text-stone-900" />
                    </div>
                    <div className="text-stone-300 text-xs font-light space-y-1.5 flex-1">
                      <p className="font-medium text-white">Инструкции по входу:</p>
                      <p>• Поднимитесь на 2-й этаж ТРЦ «Глобал Сити» и покажите билет на входе в ресторан.</p>
                      <p>• Бронь сохраняется в течение 15 минут после назначенного времени.</p>
                      <p>• Если ваши планы изменятся, пожалуйста, отмените бронь.</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={handleCancelBooking}
                    className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Trash2 size={15} />
                    Отменить бронирование
                  </button>
                  <p className="text-[10px] text-stone-400 font-mono">Бронь создана {bookingTicket.timestamp}</p>
                </div>
              </div>
            ) : (
              // Table Reservation Form
              <form id="booking-form" onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* 1. Guests slider */}
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                    <Users size={14} className="text-amber-500" />
                    1. Количество гостей: <span className="text-white font-bold font-mono">{guests} чел.</span>
                  </label>
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGuests(g)}
                        className={`flex-1 h-10 rounded-xl font-mono text-sm font-semibold transition-all border cursor-pointer ${
                          guests === g
                            ? "bg-amber-500 border-amber-500 text-stone-950 shadow-lg shadow-amber-500/20"
                            : "bg-white/5 border-white/10 text-stone-300 hover:border-white/20 hover:bg-white/10"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const count = prompt("Укажите число гостей:");
                        if (count && !isNaN(Number(count))) {
                          setGuests(Math.min(100, Math.max(1, Number(count))));
                        }
                      }}
                      className="h-10 px-3 bg-white/5 hover:bg-white/10 text-stone-300 rounded-xl text-xs font-semibold cursor-pointer border border-white/10"
                    >
                      9+
                    </button>
                  </div>
                </div>

                {/* 2. Date and Time slots */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                      <Calendar size={14} className="text-amber-500" />
                      2. Выберите дату:
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 font-mono shadow-sm"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                      <Clock size={14} className="text-amber-500" />
                      3. Время прибытия:
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 font-mono shadow-sm"
                    >
                      <option value="" className="bg-[#180d0a]">Выберите время</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#180d0a]">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Table types selections */}
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                    <Compass size={14} className="text-amber-500" />
                    4. Предпочтения по залу:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {tableOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTableType(opt.id)}
                        className={`flex flex-col items-start p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden h-32 justify-between ${
                          tableType === opt.id
                            ? "border-amber-500 bg-amber-500/10 shadow-lg"
                            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                        }`}
                      >
                        {tableType === opt.id && (
                          <span className="absolute top-3 right-3 bg-amber-500 text-stone-950 rounded-full p-0.5">
                            <Check size={12} />
                          </span>
                        )}
                        <span className="font-serif font-bold text-sm text-white">{opt.name}</span>
                        <span className="text-[10px] text-stone-300 line-clamp-2 leading-relaxed">{opt.desc}</span>
                        <span className="text-[10px] font-bold font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/10">
                          {opt.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Guest contacts */}
                <div className="space-y-4 pt-2 border-t border-white/5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase text-stone-300">Ваше имя *</label>
                      <input
                        type="text"
                        placeholder="Александр"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 shadow-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold uppercase text-stone-300">Номер телефона *</label>
                      <input
                        type="tel"
                        placeholder="+7 (999) 123-45-67"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 font-mono shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase text-stone-300">Особые пожелания (необязательно)</label>
                    <textarea
                      placeholder="Например: день рождения (хотим поздравление от шефа), детский стульчик, тихий столик..."
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:bg-white/10 shadow-sm resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-[1.01] transition-all text-center tracking-wide cursor-pointer"
                >
                  Оформить бронирование
                </button>
              </form>
            )}
          </div>

          {/* Right Hall Gallery / Details Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="font-serif text-2xl font-bold text-white text-glow-white">Залы ресторана</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Интерьер ресторана «Фрунзе» — это гармоничное сочетание современного лофта и восточного колорита: резное дерево ручной работы, мягкий бархат, ковры ручной ткацкой работы и теплое точечное освещение.
            </p>

            <div className="space-y-4">
              {tableOptions.map((opt) => (
                <div key={opt.id} className="group overflow-hidden rounded-2xl border border-white/10 flex h-32 bg-white/[0.04] backdrop-blur-md hover:border-amber-500/30 transition-all">
                  <div className="w-1/3 overflow-hidden bg-[#110705]">
                    <img
                      src={opt.image}
                      alt={opt.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                    />
                  </div>
                  <div className="p-4 w-2/3 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-white text-sm">{opt.name}</h4>
                      <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed mt-1 font-light">
                        {opt.desc}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold font-mono text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/10 self-start">
                      {opt.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
