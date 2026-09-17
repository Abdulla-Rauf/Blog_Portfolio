import React from 'react';
import { Bot, Sparkles, MessageSquare, CreditCard, CheckCircle2, UserCheck, Smartphone } from 'lucide-react';

export const TalentBayAIVisual = () => {
  return (
    <div className="relative w-full aspect-[4/3] bg-obsidian-950 border border-white/15 p-5 sm:p-6 flex flex-col justify-between overflow-hidden group-hover:border-volt/40 transition-colors select-none">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-volt/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header: Dual App Platform Indicator */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <Smartphone className="w-3.5 h-3.5 text-volt" />
          <span className="text-white font-bold uppercase tracking-wider">Dual Flutter Applications</span>
        </div>
        <span className="px-2 py-0.5 bg-volt/10 text-volt border border-volt/30 uppercase tracking-widest font-bold">
          Play Store & App Store
        </span>
      </div>

      {/* Center: AI Matching Engine Card & Chat Preview */}
      <div className="relative z-10 my-auto py-3 space-y-3">
        {/* Gemini AI Matching Engine Card */}
        <div className="p-3.5 bg-surface-card border border-white/10 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-volt" />
              <span className="font-display font-bold text-xs text-white uppercase tracking-wider">
                Gemini AI Candidate Matching
              </span>
            </div>
            <span className="font-mono text-[10px] text-volt font-bold">~40% Faster</span>
          </div>

          <div className="p-2.5 bg-obsidian-900 border border-white/5 flex items-center justify-between font-mono text-xs">
            <div className="space-y-0.5">
              <div className="text-[10px] text-zinc-400">SENIOR FLUTTER ENGINEER</div>
              <div className="text-white font-bold">Skill Assessment Passed</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] text-zinc-500">SEMANTIC MATCH</div>
              <div className="text-sm font-black text-emerald-400">96.8%</div>
            </div>
          </div>
        </div>

        {/* Real-Time Chat & Subscription Row */}
        <div className="grid grid-cols-2 gap-2 font-mono text-xs">
          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px]">
              <MessageSquare className="w-3.5 h-3.5 text-volt" />
              <span>Real-Time Chat</span>
            </div>
            <div className="text-white font-bold text-[11px] truncate">
              Firestore Sync & FCM
            </div>
          </div>

          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px]">
              <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              <span>Subscription Engine</span>
            </div>
            <div className="text-white font-bold text-[11px] truncate">
              Razorpay Webhooks
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Seal */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-zinc-400">
        <span>Clean Architecture (BLoC/Cubit)</span>
        <span className="text-white font-medium flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-volt" /> 99% Crash-Free Rate
        </span>
      </div>
    </div>
  );
};

export default TalentBayAIVisual;
