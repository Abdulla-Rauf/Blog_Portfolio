import React from 'react';
import { Navigation, Users, FileText, CreditCard, CheckCircle2, Shield } from 'lucide-react';

export const EduSynERPVisual = () => {
  return (
    <div className="relative w-full aspect-[4/3] bg-obsidian-950 border border-white/15 p-5 sm:p-6 flex flex-col justify-between overflow-hidden group-hover:border-volt/40 transition-colors select-none">
      {/* Background Subtle Transit Grid */}
      <div className="absolute inset-0 bg-editorial-grid opacity-50 pointer-events-none" />

      {/* Top Header: Multi-Role ERP Indicator */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-volt" />
          <span className="text-white font-bold uppercase tracking-wider">Enterprise School ERP</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <CreditCard className="w-3.5 h-3.5" />
          <span>Stripe Subscriptions</span>
        </div>
      </div>

      {/* Center: Live GPS Bus Tracker & 4 Roles Matrix */}
      <div className="relative z-10 my-auto py-3 space-y-3">
        {/* Live GPS School Bus Tracking Preview */}
        <div className="p-3 bg-surface-card border border-white/10 space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <div className="flex items-center gap-2 text-volt font-bold">
              <Navigation className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE GPS TRANSIT TRACKING</span>
            </div>
            <span className="text-zinc-400">Route 04 &bull; In Transit</span>
          </div>

          {/* Abstract Transit Route Line */}
          <div className="p-2.5 bg-obsidian-900 border border-white/5 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white font-bold text-[11px]">School Bus #12</span>
            </div>
            <div className="text-right text-[10px] text-volt font-semibold">
              Arrival: 4 mins &bull; Kalman Filtered
            </div>
          </div>
        </div>

        {/* 4 User Roles Grid */}
        <div className="grid grid-cols-4 gap-1.5 text-center font-mono">
          <div className="p-2 bg-surface border border-white/10">
            <div className="text-[8px] text-zinc-500 uppercase">ROLE 1</div>
            <div className="text-[11px] font-bold text-white">Admin</div>
          </div>
          <div className="p-2 bg-surface border border-white/10">
            <div className="text-[8px] text-zinc-500 uppercase">ROLE 2</div>
            <div className="text-[11px] font-bold text-white">Teacher</div>
          </div>
          <div className="p-2 bg-surface border border-white/10">
            <div className="text-[8px] text-zinc-500 uppercase">ROLE 3</div>
            <div className="text-[11px] font-bold text-volt">Parent</div>
          </div>
          <div className="p-2 bg-surface border border-white/10">
            <div className="text-[8px] text-zinc-500 uppercase">ROLE 4</div>
            <div className="text-[11px] font-bold text-white">Student</div>
          </div>
        </div>
      </div>

      {/* Bottom Features Footer */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-zinc-400">
        <span>Biometric Attendance & PDF Grade Reports</span>
        <span className="text-white font-medium flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-volt" /> Live Deployment
        </span>
      </div>
    </div>
  );
};

export default EduSynERPVisual;
