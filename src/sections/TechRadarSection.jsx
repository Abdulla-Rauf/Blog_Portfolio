import React, { useState, useEffect } from 'react';
import { Sparkles, ExternalLink, CheckCircle2, RefreshCw } from 'lucide-react';
import { fetchTechUpdates, triggerLiveTechSync } from '../services/api';

export const TechRadarSection = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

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

  return (
    <section id="radar" className="bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-[#2E9E5B] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
            ARCHIVE // LIVE TECH RADAR
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            LIVE TECHNOLOGY <span className="font-serif italic font-normal">radar</span>.
          </h2>
        </div>

        <button
          type="button"
          onClick={handleSync}
          disabled={syncing}
          className="notebook-btn inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase cursor-pointer disabled:opacity-50 self-start sm:self-end"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? 'Syncing...' : 'Sync Live Feeds'}</span>
        </button>
      </div>

      {loading && updates.length === 0 ? (
        <div className="p-6 bg-white border border-[#1D1D1B]/20 font-mono text-xs">
          Loading live technology radar...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {updates.map((item, idx) => (
            <div key={item._id || idx} className="bg-white border border-[#1D1D1B]/25 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] border-b border-[#1D1D1B]/10 pb-2">
                  <span className="px-2 py-0.5 bg-[#1885D8] text-white font-bold uppercase">
                    {item.category}
                  </span>
                  <span className="text-[#6E6A61] font-bold">{item.source}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#EE4B22] uppercase">
                  <Sparkles className="w-3 h-3" /> Gemini AI Summary
                </div>

                <h3 className="font-bold text-lg text-[#1D1D1B]">{item.title}</h3>
                <p className="text-xs text-[#4A4944] leading-relaxed">{item.summary}</p>

                {item.keyTakeaways && item.keyTakeaways.length > 0 && (
                  <ul className="space-y-1.5 pt-2 border-t border-[#1D1D1B]/10">
                    {item.keyTakeaways.map((takeaway, ti) => (
                      <li key={ti} className="flex items-start gap-2 text-xs text-[#1D1D1B]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E5B] shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-[#1D1D1B]/10 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags?.map((t, ti) => (
                    <span key={ti} className="px-2 py-0.5 bg-[#F3EFE6] font-mono text-[9px] font-bold">
                      #{t}
                    </span>
                  ))}
                </div>

                {item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-[#F6B81D] font-mono text-[10px] font-bold uppercase hover:bg-[#1D1D1B] hover:text-white transition-colors"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TechRadarSection;
