import { useState, useRef, useEffect } from "react";
import { Bot, MessageCircle, X, Minus, Send, Phone, Sparkles, RefreshCw, ChevronRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { sendChatMessage, type ChatMessage } from "../lib/aiChat";
import siteConfig from "../config/siteConfig";

const SUGGESTED_PROMPTS = [
  { label: "🌟 About Ashik", prompt: "Tell me about Ashraful Alam Ashik and his background." },
  { label: "💼 Top Projects", prompt: "What are Ashik's top featured projects and case studies?" },
  { label: "🛠️ Tech Stack", prompt: "What technologies and skills does Ashik specialize in?" },
  { label: "📱 Contact / Hire", prompt: "How can I contact or hire Ashik for a project?" },
];

export function FloatingAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: "👋 **Hello!** I am Ashik's AI Portfolio Assistant. How can I help you today? You can ask me about his **projects, skills, services, or contact details** in English or বাংলা!",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages, isLoading]);

  const handleSend = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || isLoading) return;

    setInput("");
    const newMessages: ChatMessage[] = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(newMessages);
      setMessages([...newMessages, { role: "model", content: reply }]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "model",
          content: "দুঃখিত, সংযোগে সাময়িক সমস্যা হচ্ছে। আপনি সরাসরি আশিকের সাথে [WhatsApp-এ যোগাযোগ করতে পারেন](http://wa.me/+8801737940250)!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        role: "model",
        content: "চ্যাট রিসেট করা হয়েছে। আমি আপনাকে কীভাবে সাহায্য করতে পারি? (Chat reset. How can I assist you?)",
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[80vh] bg-zinc-950/95 backdrop-blur-xl border border-zinc-800/90 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border-b border-zinc-800/80 p-3.5 sm:p-4 flex justify-between items-center relative">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-white shadow-md shadow-[#22C55E]/20">
                  <Bot size={20} />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#22C55E] border-2 border-zinc-950 rounded-full animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-zinc-100 flex items-center gap-1.5">
                  Ashik AI Assistant
                  <span className="px-1.5 py-0.2 bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-semibold rounded-full border border-[#22C55E]/30">
                    Online
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">Ask anything about skills & projects</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 transition-colors cursor-pointer"
                title="Reset Chat"
                aria-label="Reset Chat"
              >
                <RefreshCw size={15} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 transition-colors cursor-pointer"
                title="Minimize"
                aria-label="Minimize"
              >
                <Minus size={17} />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-zinc-800">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white rounded-br-none shadow-md shadow-[#22C55E]/10 font-medium"
                      : "bg-zinc-900/90 border border-zinc-800/80 text-zinc-200 rounded-bl-none shadow-sm [&>p]:mb-2 last:[&>p]:mb-0 [&>ul]:list-disc [&>ul]:ml-4 [&>ul]:space-y-1 [&>ol]:list-decimal [&>ol]:ml-4 [&>ol]:space-y-1 [&>strong]:text-[#22C55E] [&>strong]:font-semibold [&>a]:text-[#22C55E] [&>a]:underline [&>a]:font-medium"
                  }`}
                >
                  {msg.role === "user" ? (
                    msg.content
                  ) : (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                  )}
                </div>
              </div>
            ))}

            {/* Quick Suggestion Chips (shown after welcome message) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] text-zinc-500 font-medium px-1 flex items-center gap-1">
                  <Sparkles size={11} className="text-[#22C55E]" /> Suggested Questions:
                </p>
                <div className="flex flex-col gap-1.5">
                  {SUGGESTED_PROMPTS.map((item, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => handleSend(item.prompt)}
                      className="text-left text-xs bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 hover:text-[#22C55E] border border-zinc-800/70 hover:border-[#22C55E]/40 px-3 py-2 rounded-xl transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronRight size={13} className="text-zinc-500 group-hover:text-[#22C55E] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl rounded-bl-none px-4 py-3 text-sm flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-zinc-950 border-t border-zinc-800/80 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything in English or বাংলা..."
              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-[#22C55E]/60 focus:ring-1 focus:ring-[#22C55E]/30 transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white flex items-center justify-center hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-md shadow-[#22C55E]/10"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Launcher Buttons */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* WhatsApp Quick Action Button */}
        <a
          href={siteConfig.personal.whatsapp || "http://wa.me/+8801737940250"}
          target="_blank"
          rel="noreferrer"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/25 hover:scale-110 hover:shadow-[#25D366]/40 transition-all cursor-pointer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <Phone size={19} />
        </a>

        {/* AI Chat Launcher Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="h-11 sm:h-12 px-3.5 sm:px-4.5 rounded-full bg-zinc-900 border border-zinc-700/80 hover:border-[#22C55E]/60 text-white flex items-center gap-2.5 shadow-xl shadow-black/60 hover:scale-105 transition-all cursor-pointer group"
          aria-label="Toggle AI Assistant"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center group-hover:bg-[#22C55E] group-hover:text-white transition-all">
            <Bot size={17} />
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-[#22C55E] transition-colors">
            {isOpen ? "Close Assistant" : "Ask AI Assistant"}
          </span>
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
        </button>
      </div>
    </div>
  );
}

export default FloatingAiWidget;
