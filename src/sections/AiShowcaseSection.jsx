import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Sparkles,
  Send,
  Loader2,
  CheckCircle2,
  Code,
  Layers,
  ArrowRight,
  Terminal,
  Zap,
} from 'lucide-react';
import { queryGeminiAI } from '../services/api';

const AI_PILLARS = [
  {
    title: 'Semantic Vector & Profile Matching',
    model: 'Google Gemini AI',
    description:
      'Engineered intelligent candidate-to-job matching pipelines for TalentBay, parsing unstructured resumes and extracting verified skill embeddings.',
    benchmark: '~40% Recruiter Time Saved',
  },
  {
    title: 'Deterministic JSON Output Schemas',
    model: 'Gemini 1.5 / 2.0 Flash',
    description:
      'Enforcing strict structural contracts via system prompts and JSON schema declarations to guarantee mobile clients receive parse-safe payloads every time.',
    benchmark: '100% Type-Safe Contracts',
  },
  {
    title: 'Multimodal Stream Ingestion',
    model: 'Gemini Multimodal API',
    description:
      'Real-time streaming synthesis of engineering articles and RSS technology feeds, extracting executive abstracts and key takeaways in sub-second latency.',
    benchmark: '< 800ms Token Streaming',
  },
];

export const AiShowcaseSection = () => {
  const [promptInput, setPromptInput] = useState('');
  const [conversation, setConversation] = useState([
    {
      role: 'assistant',
      content:
        "Hello! I am Abdulla Rauf's portfolio intelligence copilot powered by Google Gemini. Ask me about his Flutter Clean Architecture patterns, 400+ IoT endpoint deployments, or team leadership experience.",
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
      if (response.success && response.reply) {
        setConversation((prev) => [
          ...prev,
          { role: 'assistant', content: response.reply },
        ]);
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
    } catch (err) {
      setConversation((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Abdulla Rauf is a Senior Flutter Developer with 4+ years of experience leading mobile teams at Waqttix LLP and Confio Technologies, building systems with Clean Architecture, BLoC, and Gemini AI.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handlePresetPrompt = (preset) => {
    setPromptInput(preset);
  };

  return (
    <section
      id="ai"
      className="py-28 sm:py-36 bg-obsidian-950 text-white border-b border-white/10 relative overflow-hidden selection:bg-[#D4FF00] selection:text-black"
    >
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-[#D4FF00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 07 / AI SHOWCASE
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Generative AI Integration & Intelligent Systems
          </span>
        </div>

        {/* Section Heading: Exact requested "BUILDING WITH INTELLIGENCE." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[76px] uppercase tracking-tight text-white leading-none max-w-5xl">
              BUILDING WITH INTELLIGENCE.
            </h2>
            <p className="mt-4 text-neutral-300 text-sm sm:text-base max-w-2xl font-sans">
              Deploying Google Gemini AI to elevate mobile and cloud workflows with autonomous matching, entity parsing, and contextual intelligence.
            </p>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono text-neutral-300">
            <Sparkles className="w-4 h-4 text-[#D4FF00]" />
            <span>
              Engine: <strong className="text-white">Google Gemini API</strong>
            </span>
          </div>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Architecture Pillars */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {AI_PILLARS.map((p, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-[#D4FF00]/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-black text-base text-white group-hover:text-[#D4FF00] transition-colors">
                      {p.title}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-[#D4FF00] border border-neutral-700">
                      {p.model}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-3">
                    {p.description}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-800/80">
                    <span>Performance Benchmark</span>
                    <span className="text-[#D4FF00] font-bold">{p.benchmark}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Zero Key Exposure Assurance */}
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800 text-xs font-mono text-neutral-400 flex items-center gap-3">
              <Zap className="w-4 h-4 text-[#D4FF00] shrink-0" />
              <span>
                <strong className="text-white">Backend-Isolated Proxy:</strong> All prompt engineering, rate limits, and Gemini API keys run securely on Node.js.
              </span>
            </div>
          </div>

          {/* Right: Interactive Gemini AI Workbench Simulator */}
          <div className="lg:col-span-7 rounded-2xl bg-neutral-900/50 border border-neutral-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 text-[#D4FF00]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                    Gemini Production AI Copilot
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#D4FF00]">
                  <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
                  LIVE REASONING
                </div>
              </div>

              {/* Message Feed */}
              <div className="space-y-3.5 max-h-72 overflow-y-auto pr-2 scrollbar-none mb-4">
                {conversation.map((msg, i) => (
                  <div
                    key={i}
                    className={`p-3.5 rounded-xl text-xs font-sans leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-neutral-800 text-white ml-8 font-medium border border-neutral-700'
                        : 'bg-neutral-950/80 text-neutral-300 mr-4 border border-neutral-800/80 font-normal'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-1">
                      {msg.role === 'user' ? 'You' : 'Gemini AI'}
                    </div>
                    {msg.content}
                  </div>
                ))}
                {loading && (
                  <div className="p-3.5 rounded-xl bg-neutral-950/80 text-neutral-400 text-xs flex items-center gap-2 border border-neutral-800 font-mono">
                    <Loader2 className="w-3.5 h-3.5 text-[#D4FF00] animate-spin" />
                    Synthesizing response via Google Gemini...
                  </div>
                )}
              </div>

              {/* Suggested Quick Prompts */}
              <div className="space-y-1.5 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Quick Query Prompts:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Explain Abdulla\'s Flutter Clean Architecture',
                    'How does Medha IoT handle 400+ endpoints?',
                    'What AI features were built into TalentBay?',
                  ].map((p, pidx) => (
                    <button
                      key={pidx}
                      type="button"
                      onClick={() => handlePresetPrompt(p)}
                      className="px-2.5 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-[11px] font-mono text-neutral-400 hover:text-[#D4FF00] hover:border-[#D4FF00]/50 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Prompt Input Form */}
            <form onSubmit={handleSendPrompt} className="relative">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ask Gemini about Abdulla's projects or architecture..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-4 pr-12 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
              />
              <button
                type="submit"
                disabled={loading || !promptInput.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white text-black hover:bg-[#D4FF00] disabled:opacity-40 transition-colors"
                title="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiShowcaseSection;
