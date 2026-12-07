import React from 'react';
import { X, Sparkles, Clock, Calendar, ExternalLink, CheckCircle } from 'lucide-react';

export const ArticleReadingModal = ({ article, onClose, onSummarizeWithAI }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1D1D1B]/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#F3EFE6] border border-[#1D1D1B] text-[#1D1D1B] shadow-2xl my-auto max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 bg-[#F27BA5] border-b border-[#1D1D1B]">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase">
            <span className="px-2.5 py-0.5 bg-white border border-[#1D1D1B]">{article.category}</span>
            {article.aiGenerated && (
              <span className="px-2 py-0.5 bg-[#1D1D1B] text-white flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#F6B81D]" /> AI-Assisted
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 bg-white border border-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-white cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-10 overflow-y-auto space-y-5 flex-1">
          <div>
            <h2 className="font-bold text-2xl sm:text-3xl text-[#1D1D1B]">{article.title}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[#6E6A61]">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#EE4B22]" />
                {new Date(article.publishedAt || Date.now()).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#1885D8]" />
                {article.readTime || '5 min read'}
              </span>
            </div>
          </div>

          {article.aiKeyTakeaways && article.aiKeyTakeaways.length > 0 && (
            <div className="p-4 bg-[#EAE3D5] border border-[#1D1D1B]/25 space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#EE4B22] uppercase font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gemini AI Takeaways</span>
              </div>
              <ul className="space-y-1.5">
                {article.aiKeyTakeaways.map((takeaway, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#1D1D1B]">
                    <CheckCircle className="w-3.5 h-3.5 text-[#2E9E5B] shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-5 bg-white border border-[#1D1D1B]/25 text-xs sm:text-sm text-[#1D1D1B] leading-relaxed whitespace-pre-line">
            {article.content || article.excerpt}
          </div>
        </div>

        <div className="p-4 border-t border-[#1D1D1B]/20 bg-[#EAE3D5] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onSummarizeWithAI) onSummarizeWithAI(article);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] font-mono text-xs font-bold uppercase cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F6B81D]" />
            <span>Generate Gemini Summary</span>
          </button>

          {article.sourceUrl && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="notebook-btn inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold uppercase"
            >
              <span>Original Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleReadingModal;
