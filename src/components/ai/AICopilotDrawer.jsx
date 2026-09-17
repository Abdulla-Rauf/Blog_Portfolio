import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, Loader2, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { queryGeminiAI } from '../../services/api';

const QUICK_PROMPTS = [
  "How did Abdulla reduce UI lag by 35% at Confio Technologies?",
  "Tell me about his IoT experience with MQTT, Zigbee & RS485",
  "Is he open to relocation across India & Europe?",
  "What is his role and tech stack at Waqttix LLP?",
];

export const AICopilotDrawer = () => {
  const { isAICopilotOpen, setIsAICopilotOpen } = usePortfolio();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hello! I am Abdulla Rauf's AI Engineering Copilot, powered by Google Gemini. Ask me anything about his 4+ years of Flutter experience, IoT architectures, or career achievements.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAICopilotOpen) {
      scrollToBottom();
    }
  }, [messages, isAICopilotOpen]);

  const handleSend = async (userQuestion) => {
    const questionToSend = userQuestion || input;
    if (!questionToSend || questionToSend.trim() === '' || loading) return;

    const newMessages = [...messages, { role: 'user', content: questionToSend }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      // Prepare history
      const history = newMessages.slice(1, -1).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        content: m.content,
      }));

      const res = await queryGeminiAI(questionToSend, history);
      if (res.success && res.data) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: res.data.reply, isLive: res.data.isLiveAI },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: "I apologize, I'm currently unable to retrieve that detail. Please reach out to Abdulla directly at abdullaraufputhenpurakkal@gmail.com.",
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "Abdulla Rauf has 4+ years building Flutter, IoT (MQTT/Zigbee), and AI applications. He is currently Team Lead at Waqttix LLP and open to relocation across India and Europe. Feel free to ask about TalentBay or Medha IoT!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAICopilotOpen) {
    return (
      <button
        onClick={() => setIsAICopilotOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-obsidian-900 border border-volt/40 text-white shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-volt hover:scale-105 transition-all duration-300 cursor-pointer group"
      >
        <div className="relative">
          <Sparkles className="w-5 h-5 text-volt group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-volt rounded-full animate-ping" />
        </div>
        <div className="text-left font-display">
          <div className="text-[10px] font-mono tracking-widest text-volt uppercase leading-none">
            Gemini AI
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-white">
            Ask Rauf Copilot
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-obsidian-950/95 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col animate-slide-left">
      {/* Drawer Header */}
      <div className="p-5 border-b border-white/10 bg-obsidian-900 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-volt/10 border border-volt/30 text-volt">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <span>Ask Rauf Copilot</span>
              <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
            </div>
            <div className="text-[10px] font-mono text-zinc-400">
              Powered by Google Gemini &bull; Verified Resume Knowledge
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsAICopilotOpen(false)}
          className="p-1.5 text-zinc-400 hover:text-white border border-transparent hover:border-white/20 transition-colors"
          aria-label="Close copilot"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Prompts Carousel */}
      <div className="p-3 bg-surface border-b border-white/5 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
        {QUICK_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            disabled={loading}
            className="text-[11px] font-mono px-3 py-1.5 bg-obsidian-900 border border-white/10 text-zinc-300 hover:border-volt hover:text-white transition-all flex-shrink-0"
          >
            {prompt.length > 38 ? prompt.substring(0, 38) + '...' : prompt}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((m, i) => {
          const isUser = m.role === 'user';
          return (
            <div
              key={i}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-none bg-volt/10 border border-volt/30 flex items-center justify-center text-volt flex-shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`p-3.5 max-w-[85%] text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? 'bg-volt text-black font-medium border border-volt'
                    : 'bg-surface-card border border-white/10 text-zinc-200'
                }`}
              >
                {m.content}
              </div>
              {isUser && (
                <div className="w-7 h-7 rounded-none bg-white/10 border border-white/20 flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
        {loading && (
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono py-2">
            <Loader2 className="w-4 h-4 text-volt animate-spin" />
            <span>Analyzing Abdulla's architecture with Gemini...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-white/10 bg-obsidian-900">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about IoT, Flutter, Clean Arch, or Relocation..."
            className="flex-1 bg-surface border border-white/15 px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-volt placeholder-zinc-500 font-sans"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 bg-white text-black hover:bg-volt hover:text-black disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="mt-2 text-[10px] font-mono text-zinc-500 text-center">
          Trained on Abdulla Rauf's official engineering resume and enterprise case studies.
        </div>
      </div>
    </div>
  );
};

export default AICopilotDrawer;
