import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Radio, Sparkles, ExternalLink, CheckCircle2, RefreshCw, Calendar, Tag, ShieldCheck } from 'lucide-react';
import { fetchTechUpdates, triggerLiveTechSync } from '../services/api';

export const TechRadarSection = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const loadUpdates = async () => {
    try {
      setLoading(true);
      const res = await fetchTechUpdates();
      if (res.success && res.data) {
        setUpdates(res.data);
      }
    } catch (err) {
      console.error('Failed to load tech updates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUpdates();
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await triggerLiveTechSync();
      await loadUpdates();
    } catch (err) {
      console.error(err);
    } finally {
      setSyncing(false);
    }
  };

  const filteredUpdates =
    filter === 'ALL'
      ? updates
      : updates.filter((u) => u.category?.toLowerCase() === filter.toLowerCase());

  return (
    <section
      id="radar"
      className="py-28 sm:py-36 bg-obsidian-900 border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-volt font-bold uppercase tracking-widest px-2.5 py-1 bg-volt/10 border border-volt/30">
            05 / CURRENT TECH UPDATES
          </span>
          <span className="font-mono text-xs text-offwhite-400 uppercase tracking-widest">
            RSS Ingestion & AI Automated Summarization
          </span>
        </div>

        {/* Section Heading & Refresh Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[64px] uppercase tracking-tight text-white leading-none max-w-4xl">
              LIVE TECHNOLOGY RADAR.
            </h2>
            <p className="mt-4 text-offwhite-300 text-sm sm:text-base max-w-2xl font-sans">
              Recent technology releases aggregated from public developer feeds and synthesized into concise summaries and key takeaways by Google Gemini AI.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center gap-2 px-4 py-2.5 bg-surface border border-white/15 text-offwhite-200 hover:border-volt hover:text-volt font-mono text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin text-volt' : ''}`} />
              <span>{syncing ? 'Syncing Feeds...' : 'Sync Live Feeds'}</span>
            </button>
          </div>
        </div>

        {/* Tech Updates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredUpdates.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="editorial-card p-8 flex flex-col justify-between space-y-6 group hover:border-volt/40 transition-all"
            >
              <div className="space-y-4">
                {/* Header: Category + Source + Date */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-volt/10 text-volt border border-volt/30 font-mono text-[10px] uppercase font-bold tracking-wider">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-offwhite-400">
                      {item.source}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-volt" />
                    {new Date(item.publishedAt || Date.now()).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {/* AI-Generated Label Badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface-card border border-volt/30 font-mono text-[10px] text-volt">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span className="font-bold uppercase tracking-wider">
                    AI-Generated Summary via Google Gemini
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white uppercase tracking-tight group-hover:text-volt transition-colors">
                  {item.title}
                </h3>

                {/* Short Summary */}
                <p className="text-offwhite-200 text-xs sm:text-sm leading-relaxed font-sans">
                  {item.summary}
                </p>

                {/* Key Takeaways */}
                {item.keyTakeaways && item.keyTakeaways.length > 0 && (
                  <div className="p-4 bg-obsidian-950 border border-white/10 space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-offwhite-400 font-bold">
                      Key Takeaways:
                    </div>
                    <ul className="space-y-1.5">
                      {item.keyTakeaways.map((takeaway, ti) => (
                        <li key={ti} className="flex items-start gap-2 text-xs text-offwhite-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-volt flex-shrink-0 mt-0.5" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer: Tags & Original Article Link */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags?.map((t, ti) => (
                    <span
                      key={ti}
                      className="px-2 py-0.5 bg-surface border border-white/10 font-mono text-[10px] text-zinc-400"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-black hover:bg-volt transition-all font-display text-[11px] font-black uppercase tracking-wider"
                  >
                    <span>Original Article</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechRadarSection;
