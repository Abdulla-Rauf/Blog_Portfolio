import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Send, Loader2, Zap } from 'lucide-react';
import { queryGeminiAI } from '../services/api';

const AI_PILLARS = [
  {
    title: 'Semantic Vector & Profile Matching',
    benchmark: '~40% Time Saved',
    badgeColor: 'bg-[#F27BA5] text-[#1D1D1B]',
    description:
      'Candidate-to-job matching pipelines for TalentBay, parsing unstructured resumes into verified skill embeddings.',
  },
  {
    title: 'Deterministic JSON Schemas',
    benchmark: '100% Type-Safe',
    badgeColor: 'bg-[#F6B81D] text-[#1D1D1B]',
    description:
      'Strict structural contracts via system prompts guaranteeing mobile clients receive parse-safe payloads.',
  },
  {
    title: 'Multimodal Stream Ingestion',
    benchmark: '< 800ms Stream',
    badgeColor: 'bg-[#1885D8] text-white',
    description:
      'Real-time synthesis of engineering articles and RSS feeds into concise architectural takeaways.',
  },
];

export const AiShowcaseSection = () => {
  const [promptInput, setPromptInput] = useState('');
  const [conversation, setConversation] = useState([
    {
      role: 'assistant',
      content:
        "Hello! I am Abdulla Rauf's portfolio intelligence copilot powered by Google Gemini. Ask me about his Flutter Clean Architecture patterns, 400+ IoT endpoint deployments, or team leadership.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSendPrompt = async (e) => {
    e.preventDefault();
    if (!promptInput.trim() || loading) return;

    const userMessage = promptInput.trim();
    setPromptInput('');
    setConversation((prev) => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await queryGeminiAI(userMessage, conversation);
      const replyText = response?.data?.reply || response?.reply;
      if (response.success && replyText) {
        setConversation((prev) => [...prev, { role: 'assistant', content: replyText }]);
      } else {
        setConversation((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              'Abdulla Rauf specializes in Flutter mobile engineering, high-throughput IoT networks (MQTT/Zigbee), and integrating Google Gemini AI into production architectures.',
          },
        ]);
      }
    } catch {
      setConversation((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Abdulla Rauf is a Senior Flutter Developer with 4+ years leading mobile teams at Waqttix LLP and Confio Technologies.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai" className="bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-[#1885D8] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
            EXPERIMENT // GOOGLE GEMINI
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            BUILDING WITH <span className="font-serif italic font-normal">intelligence</span>.
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#1D1D1B]/30 font-mono text-[11px] font-bold self-start lg:self-end">
          <Sparkles className="w-3.5 h-3.5 text-[#EE4B22] animate-wiggle-slow" />
          <span>Google Gemini API</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            {AI_PILLARS.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                whileHover={{ x: 4 }}
                className="bg-white border border-[#1D1D1B]/25 p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[#1D1D1B]">{p.title}</span>
                  <span className={`font-mono text-[9px] font-bold px-2 py-0.5 ${p.badgeColor}`}>
                    {p.benchmark}
                  </span>
                </div>
                <p className="text-xs text-[#6E6A61] leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="p-4 bg-[#1D1D1B] text-[#F3EFE6] font-mono text-xs flex items-center gap-3">
            <Zap className="w-4 h-4 text-[#F6B81D] shrink-0" />
            <span>
              <strong className="text-[#F6B81D]">Backend Proxy:</strong> Prompts and Gemini API keys execute securely on Node.js.
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#1D1D1B]/25 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between border-b border-[#1D1D1B]/15 pb-3 font-mono text-xs">
            <span className="font-bold flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#EE4B22]" /> Gemini Production Copilot
            </span>
            <span className="px-2 py-0.5 bg-[#2E9E5B] text-white text-[10px] font-bold">
              LIVE REASONING
            </span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {conversation.map((msg, i) => (
              <div
                key={i}
                className={`p-3.5 border border-[#1D1D1B]/20 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#F6B81D] text-[#1D1D1B] ml-8 font-bold'
                    : 'bg-[#F3EFE6] text-[#1D1D1B] mr-4'
                }`}
              >
                <div className="text-[9px] font-mono font-bold uppercase text-[#6E6A61] mb-1">
                  {msg.role === 'user' ? 'You' : 'Gemini AI'}
                </div>
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="p-3 bg-[#F3EFE6] border border-[#1D1D1B]/20 text-xs flex items-center gap-2 font-mono">
                <Loader2 className="w-3.5 h-3.5 text-[#EE4B22] animate-spin" />
                Synthesizing via Google Gemini...
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              "Explain Abdulla's Clean Architecture",
              'How does Medha IoT handle 400+ nodes?',
              'What AI features are in TalentBay?',
            ].map((p, pidx) => (
              <button
                key={pidx}
                type="button"
                onClick={() => setPromptInput(p)}
                className="px-2.5 py-1 bg-[#F3EFE6] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold hover:bg-[#F6B81D] transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          <form onSubmit={handleSendPrompt} className="flex items-center gap-2">
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask Gemini about Abdulla's projects or architecture..."
              className="flex-1 bg-[#F3EFE6] border border-[#1D1D1B] px-4 py-2.5 font-mono text-xs focus:outline-none focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !promptInput.trim()}
              className="px-4 py-2.5 bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] disabled:opacity-40 font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AiShowcaseSection;
