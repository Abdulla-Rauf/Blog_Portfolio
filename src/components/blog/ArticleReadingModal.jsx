import React from 'react';
import { X, Sparkles, Clock, Calendar, ExternalLink, CheckCircle, Tag, BookOpen } from 'lucide-react';

export const ArticleReadingModal = ({ article, onClose, onSummarizeWithAI }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-obsidian-900 border border-white/15 text-white shadow-2xl my-auto max-h-[90vh] flex flex-col">
        {/* Sticky Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-obsidian-950/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 bg-volt/10 text-volt border border-volt/30 font-mono text-[10px] uppercase font-bold tracking-widest">
              {article.category}
            </span>
            {article.aiGenerated && (
              <span className="px-2 py-0.5 bg-white/10 text-white font-mono text-[9px] uppercase tracking-wider flex items-center gap-1 border border-white/20">
                <Sparkles className="w-3 h-3 text-volt" />
                <span>AI-Assisted</span>
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white border border-transparent hover:border-white/20 transition-colors cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Article Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 flex-1">
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-tight">
              {article.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono text-offwhite-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-volt" />
                {new Date(article.publishedAt || Date.now()).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-volt" />
                {article.readTime || '5 min read'}
              </span>
              {article.source && (
                <span className="text-zinc-500">Source: {article.source}</span>
              )}
            </div>
          </div>

          {/* AI Key Takeaways Box */}
          {article.aiKeyTakeaways && article.aiKeyTakeaways.length > 0 && (
            <div className="p-4 bg-surface border border-white/10 border-l-2 border-l-volt space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-volt uppercase tracking-wider font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gemini AI Architectural Takeaways</span>
              </div>
              <ul className="space-y-1.5">
                {article.aiKeyTakeaways.map((takeaway, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-offwhite-200">
                    <CheckCircle className="w-3.5 h-3.5 text-volt flex-shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Main Article Content */}
          <div className="text-offwhite-200 text-sm sm:text-base leading-relaxed space-y-4 font-sans whitespace-pre-line border-t border-white/10 pt-6">
            {article.content || article.excerpt}
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                Tags:
              </span>
              {article.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 bg-surface border border-white/10 font-mono text-[11px] text-offwhite-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-white/10 bg-obsidian-950 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              if (onSummarizeWithAI) onSummarizeWithAI(article);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-volt/10 text-volt border border-volt/30 font-display text-xs font-bold uppercase tracking-wider hover:bg-volt hover:text-black transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Fresh Gemini Summary</span>
          </button>

          {article.sourceUrl && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-offwhite-400 hover:text-white transition-colors"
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
