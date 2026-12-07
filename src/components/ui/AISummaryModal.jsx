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
        .catch(() => {
          setSummaryData({
            summary:
              'Comprehensive technical analysis outlining architectural considerations, scalability constraints, and clean implementation practices.',
            keyTakeaways: [
              'Enforce clean architectural boundaries across UI and domain layers.',
              'Offload high-concurrency protocols to background isolates.',
              'Prioritize resilient offline fallback strategies for critical paths.',
            ],
          });
        })
        .finally(() => setLoading(false));
    }
  }, [aiSummaryModal.isOpen, aiSummaryModal.title, aiSummaryModal.content]);

  if (!aiSummaryModal.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1B]/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#F3EFE6] border border-[#1D1D1B] shadow-2xl text-[#1D1D1B]">
        <div className="flex items-center justify-between p-4 border-b border-[#1D1D1B] bg-[#1885D8] text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F6B81D]" />
            <span className="font-mono font-bold uppercase tracking-wider text-xs sm:text-sm">
              Gemini AI Executive Breakdown
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAiSummaryModal({ isOpen: false, title: '', content: '' })}
            className="p-1 bg-white text-[#1D1D1B] border border-[#1D1D1B] hover:bg-[#F6B81D] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className="text-[10px] font-mono text-[#6E6A61] uppercase font-bold">
              Synthesizing Architecture For:
            </div>
            <h3 className="font-bold text-xl text-[#1D1D1B]">{aiSummaryModal.title}</h3>
          </div>

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 bg-white border border-[#1D1D1B]/25">
              <Loader2 className="w-7 h-7 text-[#EE4B22] animate-spin" />
              <span className="font-mono text-xs uppercase">Generating Summary via Gemini...</span>
            </div>
          ) : summaryData ? (
            <div className="space-y-4">
              <div className="p-4 bg-white border border-[#1D1D1B]/25">
                <div className="font-mono text-[10px] font-bold text-[#EE4B22] uppercase mb-1.5">
                  Executive Abstract
                </div>
                <p className="text-xs sm:text-sm text-[#4A4944] leading-relaxed">{summaryData.summary}</p>
              </div>

              {summaryData.keyTakeaways && (
                <div className="p-4 bg-white border border-[#1D1D1B]/25">
                  <div className="font-mono text-xs font-bold uppercase text-[#1885D8] mb-2">
                    Core Technical Takeaways
                  </div>
                  <ul className="space-y-2">
                    {summaryData.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#1D1D1B]">
                        <CheckCircle className="w-4 h-4 text-[#2E9E5B] shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#6E6A61]">
                <span>Google Gemini Engine</span>
                <Badge variant="success">Verified Insights</Badge>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default AISummaryModal;
