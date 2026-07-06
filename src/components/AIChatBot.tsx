import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

interface AIChatBotProps {
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export default function AIChatBot({ isOpen: controlledIsOpen, setIsOpen: controlledSetIsOpen }: AIChatBotProps = {}) {
  const [localIsOpen, setLocalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : localIsOpen;
  const setIsOpen = controlledSetIsOpen !== undefined ? controlledSetIsOpen : setLocalIsOpen;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Здравствуйте! 🌸 Рад приветствовать вас от лица ресторана «Фрунзе» у метро Южная. Я ваш виртуальный консьерж. С удовольствием помогу выбрать блюдо из нашего меню, расскажу о бронировании столов, условиях проведения банкетов или о том, как нас найти. О чем бы вы хотели узнать?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Какое у вас фирменное блюдо?",
    "Как забронировать стол?",
    "Где именно в ТРЦ вы находитесь?",
    "Цены на банкеты"
  ];

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setError(null);

    // Map the message history for Gemini (roles: user, model)
    const history = messages.map(m => ({
      role: m.role,
      text: m.text
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: history
        })
      });

      if (!response.ok) {
        throw new Error("Не удалось получить ответ. Пожалуйста, попробуйте еще раз.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "model",
        text: data.text || "Простите, возникла небольшая заминка с ответом. Попробуйте переспросить.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setError("Ошибка соединения. Пожалуйста, попробуйте позже.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="ai-chat-trigger"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 bg-[#180d0a]/90 backdrop-blur-md text-white px-5 py-4 rounded-full shadow-2xl hover:bg-amber-500 hover:text-stone-950 transition-colors border border-white/10 hover:border-amber-500/30 font-medium group cursor-pointer"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
            <MessageSquare size={20} className="text-amber-400 group-hover:rotate-6 transition-transform" />
            <span className="text-sm tracking-wide">AI-Помощник</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chat-window"
            initial={{ y: 80, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="bg-[#180d0a]/95 backdrop-blur-2xl rounded-2xl shadow-3xl w-[380px] h-[550px] max-w-[calc(100vw-2rem)] border border-white/15 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-white/[0.04] text-white px-5 py-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/5 border border-amber-500/20 flex items-center justify-center">
                  <Sparkles size={18} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-white text-glow-white leading-tight">Консьерж Фрунзе</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] font-mono text-stone-300 tracking-wider uppercase">онлайн-консультант</span>
                  </div>
                </div>
              </div>
              <button
                id="ai-chat-close"
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-transparent custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-amber-500 text-stone-950 rounded-br-none shadow-lg shadow-amber-500/10 font-medium"
                        : "bg-white/5 text-stone-200 border border-white/10 rounded-bl-none shadow-2xl backdrop-blur-xl font-light"
                    }`}
                  >
                    {msg.text.split("\n").map((para, i) => (
                      <p key={i} className={i > 0 ? "mt-2" : ""}>
                        {para}
                      </p>
                    ))}
                    <span
                      className={`text-[9px] block mt-1.5 font-mono text-right ${
                        msg.role === "user" ? "text-stone-800" : "text-stone-400"
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex justify-center">
                  <div className="bg-rose-500/10 text-rose-300 text-xs px-3 py-2 rounded-xl border border-rose-500/20 flex items-center gap-1.5">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-white/5 bg-transparent flex flex-wrap gap-1.5">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(p)}
                    className="text-[11px] bg-white/5 hover:bg-white/10 text-stone-300 px-2.5 py-1.5 rounded-full border border-white/10 transition-colors text-left font-light cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input Box */}
            <form
              id="ai-chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-white/5 bg-white/[0.02] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Спросите о меню, бронировании..."
                className="flex-1 text-sm bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500 focus:bg-white/10 transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 p-2.5 rounded-xl transition-colors disabled:bg-white/5 disabled:text-stone-500 cursor-pointer"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
