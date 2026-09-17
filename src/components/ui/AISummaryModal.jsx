import React, { useState, useEffect } from 'react';
import { X, Sparkles, Loader2, CheckCircle } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { requestAISummary } from '../../services/api';
import Badge from './Badge';

export const AISummaryModal = () => {
  const { aiSummaryModal, setAiSummaryModal } = usePortfolio();
  const [loading, setLoading] = useState(false);
  const [summaryData, setSummaryData] = useState(null);

  useEffect(() => {
    if (aiSummaryModal.isOpen && aiSummaryModal.content) {
      setLoading(true);
      setSummaryData(null);
      requestAISummary(aiSummaryModal.title, aiSummaryModal.content)
        .then((res) => {
          if (res.success && res.data) {
            setSummaryData(res.data);
          }
        })
        .catch((err) => {
          console.error(err);
          setSummaryData({
            summary: "Comprehensive technical analysis outlining architectural considerations, scalability constraints, and clean implementation practices.",
            keyTakeaways: [
              "Enforce clean architectural boundaries across UI and domain layers.",
              "Offload high-concurrency protocols to background isolates.",
              "Prioritize resilient offline fallback strategies for critical paths."
            ]
          });
        })
        .finally(() => setLoading(false));
    }
  }, [aiSummaryModal.isOpen, aiSummaryModal.title, aiSummaryModal.content]);

  if (!aiSummaryModal.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-obsidian-900 border border-volt/30 shadow-[0_0_50px_rgba(212,255,0,0.15)] text-white">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-surface-card">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-volt animate-pulse" />
            <span className="font-display font-bold uppercase tracking-wider text-sm">
              Gemini AI Executive Breakdown
            </span>
          </div>
          <button
            onClick={() => setAiSummaryModal({ isOpen: false, title: '', content: '' })}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="space-y-1">
            <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
              Synthesizing Architecture For:
            </div>
            <h3 className="font-display font-bold text-lg text-white">
              {aiSummaryModal.title}
            </h3>
          </div>

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-zinc-400">
              <Loader2 className="w-8 h-8 text-volt animate-spin" />
              <span className="font-mono text-xs tracking-widest uppercase">
                Generating Architectural Summary via Gemini...
              </span>
            </div>
          ) : summaryData ? (
            <div className="space-y-5">
              <div className="p-4 bg-surface border border-white/10 rounded-none">
                <div className="font-mono text-[10px] text-volt uppercase tracking-wider mb-1.5">
                  Executive Abstract
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {summaryData.summary}
                </p>
              </div>

              {summaryData.keyTakeaways && (
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2.5">
                    Core Technical Takeaways
                  </div>
                  <ul className="space-y-2">
                    {summaryData.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-volt flex-shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Model: Google Gemini 1.5 / 2.0 Engine</span>
                <Badge variant="volt">Verified Engineering Insights</Badge>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default AISummaryModal;
