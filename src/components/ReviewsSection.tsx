import { useState, useEffect, useMemo, FormEvent } from "react";
import { Star, MessageSquare, ShieldAlert, Calendar, Smile } from "lucide-react";
import { Review } from "../types";
import { INITIAL_REVIEWS } from "../data";

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("frunze_reviews");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        console.error(e);
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem("frunze_reviews", JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author,
      rating,
      text,
      date: new Date().toLocaleDateString("ru-RU"),
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem("frunze_reviews", JSON.stringify(updated));

    // Reset Form
    setAuthor("");
    setRating(5);
    setText("");
    setIsFormSubmitted(true);
    setTimeout(() => setIsFormSubmitted(false), 4000);
  };

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 4.9;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return parseFloat((sum / reviews.length).toFixed(1));
  }, [reviews]);

  return (
    <section id="reviews" className="py-20 bg-transparent border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase font-semibold">
            Мнение наших гостей
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white text-glow-white">
            Отзывы о Нас
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded"></div>
          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
            Мы ценим искреннее мнение каждого гостя и стремимся делать наш сервис безупречным.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left: Overall Rating & Form */}
          <div className="lg:col-span-5 space-y-8 text-left">
            {/* Aggregate Score Card */}
            <div className="bg-white/[0.04] backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center text-center space-y-4">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wider font-mono">Общая оценка в системе</span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-6xl font-bold text-white text-glow">{averageRating}</span>
                <span className="text-stone-400 text-sm font-light">/ 5.0</span>
              </div>
              
              {/* Star graphics */}
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={22}
                    className={
                      star <= Math.round(averageRating)
                        ? "text-amber-500 fill-amber-500"
                        : "text-white/10"
                    }
                  />
                ))}
              </div>
              <p className="text-xs text-stone-300 font-light">
                На основе {reviews.length} отзывов на нашем сайте и более 850 отзывов на Яндекс.Картах.
              </p>
            </div>

            {/* Leave a review Form */}
            <div className="bg-white/[0.04] backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
              <h3 className="font-serif text-xl font-bold text-white text-glow-white">Оставить отзыв</h3>
              
              {isFormSubmitted ? (
                <div className="bg-amber-500/10 text-amber-200 p-4 rounded-xl border border-amber-500/20 flex items-start gap-2.5">
                  <Smile size={18} className="text-amber-500 mt-0.5 animate-bounce" />
                  <div>
                    <p className="text-xs font-semibold">Спасибо за ваш отзыв!</p>
                    <p className="text-[11px] text-stone-300 font-light mt-0.5">
                      Он успешно опубликован на этой странице. Мы передадим ваши теплые слова всей команде.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {/* Rating selection */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase text-stone-300 block">Ваша оценка *</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoveredStar(star)}
                          onMouseLeave={() => setHoveredStar(null)}
                          onClick={() => setRating(star)}
                          className="p-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            size={24}
                            className={
                              star <= (hoveredStar ?? rating)
                                ? "text-amber-500 fill-amber-500"
                                : "text-white/10"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Author Name */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase text-stone-300 block">Ваше имя *</label>
                    <input
                      type="text"
                      placeholder="Ирина М."
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white/10"
                    />
                  </div>

                  {/* Review text */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase text-stone-300 block">Текст отзыва *</label>
                    <textarea
                      placeholder="Поделитесь вашими впечатлениями о вкусе блюд, обслуживании или интерьере..."
                      required
                      rows={3}
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-amber-500 focus:bg-white/10 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer text-center shadow-lg shadow-amber-500/10"
                  >
                    Опубликовать отзыв
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Reviews list */}
          <div className="lg:col-span-7 space-y-6 max-h-[650px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white/[0.04] backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl text-left space-y-4 hover:bg-white/[0.06] transition-all"
              >
                {/* Review Header */}
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-white text-sm">{rev.author}</h4>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={12}
                          className={
                            star <= rev.rating ? "text-amber-500 fill-amber-500" : "text-white/10"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono flex items-center gap-1">
                    <Calendar size={11} />
                    {rev.date}
                  </span>
                </div>

                {/* Text */}
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  {rev.text}
                </p>

                {/* Host official reply */}
                {rev.reply && (
                  <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/10 space-y-1 text-left pl-5 relative overflow-hidden">
                    {/* Decorative gold vertical bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                      <MessageSquare size={10} />
                      Администрация ресторана Фрунзе
                    </div>
                    <p className="text-[11px] text-stone-300 italic leading-relaxed">
                      «{rev.reply}»
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
