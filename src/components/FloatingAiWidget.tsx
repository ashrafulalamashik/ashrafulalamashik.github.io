import { useState, useRef, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bot,
  Minus,
  Send,
  Sparkles,
  RefreshCw,
  ChevronRight,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import siteConfig from "../config/siteConfig";
import {
  sendChatMessage,
  buildWhatsAppForwardUrl,
  type ChatMessage,
} from "../lib/aiChat";

const STORAGE_KEY = "ashik_ai_chat_history_v2";

const INITIAL_WELCOME: ChatMessage = {
  role: "model",
  content:
    "👋 **Hello!** I'm Ashik's AI Assistant. Ask anything about his **projects, skills, pricing, or availability** in English or বাংলা — if I can't answer, I'll forward your question straight to Ashik's **WhatsApp**!",
};

export function FloatingAiWidget() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [INITIAL_WELCOME];
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync messages to sessionStorage across route transitions
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // ignore quota issues
    }
  }, [messages]);

  // Listen for global "open-ai-assistant" trigger (e.g. from Command Palette)
  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      setIsOpen(true);
      const customPrompt = (e as CustomEvent<{ prompt?: string }>).detail?.prompt;
      if (customPrompt) {
        setTimeout(() => handleSend(customPrompt), 100);
      }
    };
    window.addEventListener("open-ai-assistant", handleOpenEvent);
    return () => window.removeEventListener("open-ai-assistant", handleOpenEvent);
  });

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages, isLoading]);

  // Context-aware suggested prompts based on active route
  const suggestedPrompts = useMemo(() => {
    const base = [
      { label: "🌟 About Ashik (3+ Yrs Pro / 5+ Total)", prompt: "Tell me about Ashraful Alam Ashik and his experience." },
      { label: "💰 Pricing & Packages", prompt: "What are Ashik's pricing plans and packages?" },
      { label: "💼 Top Projects & Case Studies", prompt: "What are Ashik's top featured projects?" },
      { label: "📱 Contact / Direct WhatsApp", prompt: "How can I contact or hire Ashik?" },
    ];

    if (location.pathname.startsWith("/case-study/")) {
      const slug = location.pathname.replace("/case-study/", "");
      const study = siteConfig.caseStudies.find((c) => c.slug === slug);
      if (study) {
        return [
          { label: `🔍 Ask about ${study.title}`, prompt: `Tell me about ${study.title} architecture and results.` },
          ...base.slice(1),
        ];
      }
    }

    return base;
  }, [location.pathname]);

  const handleSend = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || isLoading) return;

    setInput("");
    const newMessages: ChatMessage[] = [...messages, { role: "user", content: textToSend }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(newMessages, location.pathname);
      setMessages([
        ...newMessages,
        {
          role: "model",
          content: reply.content,
          shouldEscalate: reply.shouldEscalate,
          escalationQuery: reply.escalationQuery || textToSend,
          quickLinks: reply.quickLinks,
        },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "model",
          content:
            "দুঃখিত, সংযোগে সাময়িক সমস্যা হচ্ছে। নিচের বাটনে ক্লিক করে আপনার প্রশ্নটি সরাসরি আশিকের WhatsApp-এ ফরওয়ার্ড করতে পারেন!",
          shouldEscalate: true,
          escalationQuery: textToSend,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    const resetState: ChatMessage[] = [
      {
        role: "model",
        content: "চ্যাট রিসেট করা হয়েছে। আমি আপনাকে কীভাবে সাহায্য করতে পারি? (Chat reset. How can I assist you?)",
      },
    ];
    setMessages(resetState);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleQuickNavigate = (to: string) => {
    if (to.startsWith("/#")) {
      const targetId = to.replace("/#", "");
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    navigate(to);
  };

  const lastUserQuery =
    [...messages].reverse().find((m) => m.role === "user")?.content ||
    "General portfolio inquiry";

  return (
    <div className="no-print print:hidden fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[82vh] bg-zinc-950/95 backdrop-blur-xl border border-zinc-800/90 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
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
                  Ashik AI 2.0
                  <span className="px-1.5 py-0.5 bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-semibold rounded-full border border-[#22C55E]/30">
                    Live
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">Dynamic KB + WhatsApp Handoff</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <a
                href={buildWhatsAppForwardUrl(lastUserQuery, undefined, visitorName, location.pathname)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded-lg bg-[#22C55E]/10 hover:bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30 text-[11px] font-semibold flex items-center gap-1 transition-colors mr-1"
                title="Forward chat directly to Ashik on WhatsApp"
              >
                <MessageCircle size={12} />
                <span className="hidden sm:inline">Ask Ashik</span>
              </a>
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
              <div key={idx} className="space-y-2">
                <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white rounded-br-none shadow-md shadow-[#22C55E]/10 font-medium"
                        : "bg-zinc-900/90 border border-zinc-800/80 text-zinc-200 rounded-bl-none shadow-sm [&>p]:mb-2 last:[&>p]:mb-0 [&>h3]:text-sm [&>h3]:font-bold [&>h3]:text-white [&>h3]:mb-1.5 [&>ul]:list-disc [&>ul]:ml-4 [&>ul]:space-y-1 [&>ol]:list-decimal [&>ol]:ml-4 [&>ol]:space-y-1 [&>strong]:text-[#22C55E] [&>strong]:font-semibold [&>a]:text-[#22C55E] [&>a]:underline [&>a]:font-medium"
                    }`}
                  >
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    )}
                  </div>
                </div>

                {/* Quick Navigation Pills attached to bot message */}
                {msg.role === "model" && msg.quickLinks && msg.quickLinks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pl-1">
                    {msg.quickLinks.map((ql, qIdx) => (
                      <button
                        key={qIdx}
                        type="button"
                        onClick={() => handleQuickNavigate(ql.to)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-[#22C55E]/15 text-zinc-300 hover:text-[#22C55E] border border-zinc-800 hover:border-[#22C55E]/40 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        <span>{ql.label}</span>
                        <ArrowUpRight size={11} />
                      </button>
                    ))}
                  </div>
                )}

                {/* WhatsApp Question Forwarding Card for Unanswered / Custom / Escalated Queries */}
                {msg.role === "model" && msg.shouldEscalate && (
                  <div className="ml-1 bg-gradient-to-br from-[#22C55E]/12 via-zinc-900/95 to-zinc-950 border border-[#22C55E]/35 rounded-2xl p-3 space-y-2.5 shadow-lg">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#22C55E] flex items-center gap-1.5">
                        <MessageCircle size={13} />
                        Forward Question Directly to Ashik
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">Reply &lt; 24h</span>
                    </div>

                    {msg.escalationQuery && (
                      <p className="text-[11px] text-zinc-300 bg-zinc-950/80 border border-zinc-800 rounded-lg px-2.5 py-1.5 line-clamp-2 italic">
                        "{msg.escalationQuery}"
                      </p>
                    )}

                    <input
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Your name / contact (optional)"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950/90 px-2.5 py-1.5 text-[11px] text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-[#22C55E]/60"
                    />

                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsAppForwardUrl(
                          msg.escalationQuery || lastUserQuery,
                          undefined,
                          visitorName,
                          location.pathname
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:brightness-110 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-[#22C55E]/20 transition-all"
                      >
                        <MessageCircle size={13} />
                        <span>Send on WhatsApp</span>
                        <ArrowUpRight size={13} />
                      </a>
                      <a
                        href="tel:+8801724536134"
                        className="py-2 px-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-[#22C55E] border border-zinc-700 text-[11px] font-medium flex items-center gap-1 transition-colors"
                        title="Direct Call +880 1724-536134"
                      >
                        <Phone size={12} />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Quick Suggestion Chips (shown on fresh chat) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] text-zinc-500 font-medium px-1 flex items-center gap-1">
                  <Sparkles size={11} className="text-[#22C55E]" /> Suggested Questions:
                </p>
                <div className="flex flex-col gap-1.5">
                  {suggestedPrompts.map((item, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => handleSend(item.prompt)}
                      className="text-left text-xs bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 hover:text-[#22C55E] border border-zinc-800/70 hover:border-[#22C55E]/40 px-3 py-2 rounded-xl transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        size={13}
                        className="text-zinc-500 group-hover:text-[#22C55E] group-hover:translate-x-0.5 transition-all"
                      />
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
              placeholder="Ask anything in English or বাংলা..."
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

      {/* Floating AI Chat Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-12 w-12 sm:w-auto sm:px-4.5 rounded-full bg-zinc-900/95 backdrop-blur-md border border-zinc-700/80 hover:border-[#22C55E]/60 text-white flex items-center justify-center sm:gap-2.5 shadow-xl shadow-black/60 hover:scale-105 transition-all cursor-pointer group"
        aria-label="Toggle AI Assistant"
        title={isOpen ? "Close AI Assistant" : "Ask AI Assistant"}
      >
        <div className="w-8 h-8 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center group-hover:bg-[#22C55E] group-hover:text-white transition-all">
          <Bot size={18} />
        </div>
        <span className="hidden sm:inline text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-[#22C55E] transition-colors">
          {isOpen ? "Close Assistant" : "Ask AI Assistant"}
        </span>
        <span className="absolute -top-0.5 -right-0.5 sm:static w-2.5 h-2.5 sm:w-2 sm:h-2 rounded-full bg-[#22C55E] animate-pulse border-2 border-zinc-950 sm:border-0" />
      </button>
    </div>
  );
}

export default FloatingAiWidget;
