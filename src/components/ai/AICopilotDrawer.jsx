import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { queryGeminiAI } from '../../services/api';

const QUICK_PROMPTS = [
  'How did Abdulla reduce UI lag by 35% at Confio Technologies?',
  'Tell me about his IoT experience with MQTT, Zigbee & RS485',
  'Is he open to relocation across India & Europe?',
  'What is his role and tech stack at Waqttix LLP?',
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
            content:
              "I apologize, I'm currently unable to retrieve that detail. Please reach out directly at abdullaraufputhenpurakkal@gmail.com.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Abdulla Rauf has 4+ years building Flutter, IoT (MQTT/Zigbee), and AI applications. He is currently Team Lead at Waqttix LLP and open to relocation across India and Europe.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAICopilotOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsAICopilotOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-2.5 bg-[#1D1D1B] text-[#F3EFE6] border border-[#1D1D1B] shadow-xl hover:bg-[#EE4B22] transition-colors cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#F6B81D]" />
        <div className="text-left font-mono">
          <div className="text-[9px] text-[#F6B81D] uppercase leading-none font-bold">Gemini AI</div>
          <div className="text-xs font-bold uppercase">Ask Copilot</div>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[450px] bg-[#F3EFE6] border-l border-[#1D1D1B] text-[#1D1D1B] shadow-2xl flex flex-col">
      <div className="p-4 bg-[#1885D8] text-white border-b border-[#1D1D1B] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#F6B81D]" />
          <div>
            <div className="font-bold text-sm uppercase">Ask Rauf Copilot</div>
            <div className="text-[10px] font-mono text-white/85">Powered by Google Gemini</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsAICopilotOpen(false)}
          className="p-1.5 bg-white text-[#1D1D1B] border border-[#1D1D1B] hover:bg-[#F6B81D] cursor-pointer"
          aria-label="Close copilot"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 bg-[#EAE3D5] border-b border-[#1D1D1B]/20 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
        {QUICK_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSend(prompt)}
            disabled={loading}
            className="text-[10px] font-mono font-bold px-2.5 py-1 bg-white border border-[#1D1D1B]/25 hover:bg-[#F6B81D] shrink-0 cursor-pointer"
          >
            {prompt.length > 34 ? prompt.substring(0, 34) + '...' : prompt}
          </button>
        ))}
      </div>

      <div className="flex-1 p-5 overflow-y-auto space-y-3.5">
        {messages.map((m, i) => {
          const isUser = m.role === 'user';
          return (
            <div key={i} className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && (
                <div className="w-7 h-7 bg-[#1885D8] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`p-3 max-w-[85%] text-xs leading-relaxed border border-[#1D1D1B]/25 ${
                  isUser ? 'bg-[#F6B81D] text-[#1D1D1B] font-bold' : 'bg-white text-[#1D1D1B]'
                }`}
              >
                {m.content}
              </div>
              {isUser && (
                <div className="w-7 h-7 bg-[#F27BA5] text-[#1D1D1B] flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
        {loading && (
          <div className="inline-flex items-center gap-2 bg-white border border-[#1D1D1B]/25 px-3 py-2 text-xs font-mono">
            <Loader2 className="w-3.5 h-3.5 text-[#EE4B22] animate-spin" />
            <span>Analyzing with Gemini...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-[#1D1D1B]/20 bg-[#EAE3D5]">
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
            placeholder="Ask about IoT, Flutter, Clean Arch..."
            className="flex-1 bg-white border border-[#1D1D1B] px-3.5 py-2.5 font-mono text-xs focus:outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] disabled:opacity-40 cursor-pointer transition-colors"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AICopilotDrawer;
