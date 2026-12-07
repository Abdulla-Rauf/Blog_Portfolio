import React from 'react';
import { Smartphone, Cpu, Bot, Cloud, Wifi, Zap } from 'lucide-react';

export const AbstractTechVisual = () => {
  return (
    <div className="w-full bg-[#FAFAFA] flex flex-col justify-between select-none">
      {/* Classic Retro OS Window Titlebar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-black text-white font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#FF7EB3] border border-white/30 inline-block" />
          <span className="w-2.5 h-2.5 bg-[#FFE14D] border border-white/30 inline-block" />
          <span className="w-2.5 h-2.5 bg-[#B2F345] border border-white/30 inline-block" />
          <span className="ml-2 font-bold tracking-wider uppercase">AR-OS // SYSTEM MONITOR</span>
        </div>
        <div className="flex items-center gap-1 text-[#B2F345] font-bold">
          <Wifi className="w-3 h-3" />
          <span>60FPS</span>
        </div>
      </div>

      {/* Screen Content */}
      <div className="p-4 sm:p-5 space-y-3.5 retro-grid-bg">
        {/* Card 1: Mobile & Architecture */}
        <div className="p-3 bg-white border-2 border-black shadow-brutal-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase text-black">
              <Smartphone className="w-3.5 h-3.5 text-[#7C4DFF]" />
              Flutter Clean Architecture
            </span>
            <span className="px-2 py-0.5 bg-[#B2F345] border border-black font-mono text-[9px] font-bold text-black">
              99% CRASH-FREE
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-700">
            <span>BLoC / Cubit State Engine</span>
            <span className="font-bold text-black">&lt; 16ms frame</span>
          </div>
        </div>

        {/* Card 2: IoT Telemetry Strip */}
        <div className="p-3 bg-white border-2 border-black shadow-brutal-sm space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-extrabold uppercase text-black">
              <Cpu className="w-3.5 h-3.5 text-[#FF7EB3]" />
              Medha / Jaquar IoT Mesh
            </span>
            <span className="font-bold text-[#7C4DFF]">ACTIVE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2 bg-[#FAFAFA] border-2 border-black">
              <div className="text-[8px] text-zinc-600 font-bold">ENDPOINTS</div>
              <div className="text-xs font-extrabold text-black">400+</div>
            </div>
            <div className="p-2 bg-[#FAFAFA] border-2 border-black">
              <div className="text-[8px] text-zinc-600 font-bold">SCENES</div>
              <div className="text-xs font-extrabold text-black">1,024</div>
            </div>
            <div className="p-2 bg-[#B2F345] border-2 border-black">
              <div className="text-[8px] text-black font-bold">LATENCY</div>
              <div className="text-xs font-extrabold text-black">18ms</div>
            </div>
          </div>
        </div>

        {/* Card 3: AI + Cloud Footer Row */}
        <div className="grid grid-cols-2 gap-2.5 font-mono text-[10px]">
          <div className="p-2.5 bg-[#FFE14D] border-2 border-black flex items-center gap-2">
            <Bot className="w-4 h-4 text-black shrink-0" />
            <div>
              <div className="font-extrabold text-black leading-tight">GEMINI AI</div>
              <div className="text-[9px] text-black/80">~40% Faster Match</div>
            </div>
          </div>
          <div className="p-2.5 bg-white border-2 border-black flex items-center gap-2">
            <Cloud className="w-4 h-4 text-[#7C4DFF] shrink-0" />
            <div>
              <div className="font-extrabold text-black leading-tight">GCP &amp; NODE</div>
              <div className="text-[9px] text-zinc-600">Firebase + MongoDB</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Strip */}
      <div className="px-4 py-2 bg-white border-t-2 border-black flex items-center justify-between font-mono text-[10px] text-zinc-700">
        <span className="flex items-center gap-1 font-bold text-black">
          <Zap className="w-3 h-3 text-[#7C4DFF]" />
          TEAM LEAD @ WAQTTIX LLP
        </span>
        <span>INDIA / EUROPE</span>
      </div>
    </div>
  );
};

export default AbstractTechVisual;
