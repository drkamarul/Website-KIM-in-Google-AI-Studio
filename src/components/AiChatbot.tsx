import { Bot, Send, Sparkles, MessageSquareHeart, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AiChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content:
        "Greetings! I am Prof. Kamarul's digital academic advisor agent. I have complete access to his publications, research grants, stroke modeling projects, and supervision history. How can I help you explore collaborations or career opportunities today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const starterChips = [
    "Tell me about UNICEF child disability project",
    "Is he accepting PhD candidates?",
    "What is CaknaStrok app?",
    "Summarize his stroke modelling research",
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return;

    const updatedMsgs = [...messages, { role: "user" as const, content: text }];
    setMessages(updatedMsgs);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMsgs }),
      });
      const data = await response.json();
      if (data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            content: `I hit a temporary snag: ${data.error}. Let me help you with other CV details in the meantime!`,
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: "model", content: data.text }]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "Sorry, I could not connect with the server. Please verify your internet connection or backend port.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 text-white rounded-2xl border border-slate-800 p-4 md:p-6 shadow-xl">
      
      {/* Visual Welcome Board */}
      <div className="lg:col-span-4 space-y-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 pb-5 lg:pb-0 lg:pr-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-spin" />
            Gemini-Powered Advisor
          </div>
          
          <h3 className="text-xl font-bold bg-gradient-to-r from-white to-teal-300 bg-clip-text text-transparent leading-tight font-sans">
            AI Peer Collaboration Assistant
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
            This chatbot evaluates research alignments on behalf of Prof. Kamarul's laboratory. Ask questions about publications, books, and supervision models to get immediate academic summaries.
          </p>
        </div>

        {/* Suggestion Starter Chips */}
        <div>
          <span className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 mb-2.5">
            Suggested Prompts
          </span>
          <div className="space-y-2">
            {starterChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip)}
                className="w-full text-left flex items-center justify-between p-2.5 rounded-lg text-xs bg-slate-950/40 hover:bg-slate-800 border border-slate-800/80 hover:border-teal-500/30 text-slate-300 hover:text-white transition duration-200 cursor-pointer"
              >
                <span className="truncate">{chip}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Canvas */}
      <div className="lg:col-span-8 flex flex-col h-[500px]">
        {/* Messages Flow */}
        <div className="flex-1 overflow-y-auto p-2 space-y-4 pr-1 no-scrollbar">
          {messages.map((m, idx) => {
            const isModel = m.role === "model";
            return (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  isModel ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"
                }`}
              >
                {/* Avatar Icon */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  isModel
                    ? "bg-teal-500/10 border border-teal-500/25 text-teal-400"
                    : "bg-indigo-600 border border-indigo-500 text-white"
                }`}>
                  <Bot className="w-4 h-4" />
                </div>

                {/* message text card */}
                <div className={`p-3.5 rounded-2xl text-xs sm:text-sm font-sans leading-relaxed ${
                  isModel
                    ? "bg-slate-950/60 border border-slate-800 text-slate-250"
                    : "bg-teal-600 text-white rounded-br-none"
                }`}>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {loading && (
            <div className="flex gap-3 max-w-[85%] mr-auto text-left">
              <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="bg-slate-950/60 border border-slate-800 p-3.5 rounded-2xl text-xs sm:text-sm text-slate-400 font-mono">
                Consulting academic CV database...
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* User prompt control block */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="mt-4 pt-3 border-t border-slate-800 flex gap-2"
        >
          <input
            type="text"
            placeholder="Ask about grants, research fields, or supervisions..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-50 text-white"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-gradient-to-r from-teal-500 to-indigo-600 text-slate-950 px-5 py-3 rounded-xl hover:opacity-90 disabled:opacity-30 flex items-center gap-1.5 transition font-medium text-xs sm:text-sm cursor-pointer"
          >
            <Send className="w-4 h-4 text-slate-950" />
            <span className="hidden sm:inline font-bold">Query</span>
          </button>
        </form>
      </div>

    </div>
  );
}
