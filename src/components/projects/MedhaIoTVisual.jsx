import React from 'react';
import { Cpu, Zap, Wifi, Sliders, Sun, Activity, Radio, Cloud } from 'lucide-react';

export const MedhaIoTVisual = () => {
  return (
    <div className="relative w-full aspect-[4/3] bg-obsidian-950 border border-white/15 p-5 sm:p-6 flex flex-col justify-between overflow-hidden group-hover:border-volt/40 transition-colors select-none">
      {/* Background Subtle Radar Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-volt/10 pointer-events-none" />

      {/* Top Protocol Status Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-volt animate-ping" />
          <span className="text-white font-bold uppercase tracking-wider">MQTT 5.0 Broker</span>
          <span className="text-zinc-500">&bull;</span>
          <span className="text-zinc-400">Mesh Active</span>
        </div>
        <div className="flex items-center gap-1.5 text-volt font-bold">
          <Activity className="w-3.5 h-3.5" />
          <span>&lt; 18ms Latency</span>
        </div>
      </div>

      {/* Center Interactive Device Grid & Protocols */}
      <div className="relative z-10 my-auto py-3 space-y-3">
        {/* Device Types Row */}
        <div className="grid grid-cols-4 gap-2 text-center font-mono">
          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <Sliders className="w-4 h-4 mx-auto text-volt" />
            <div className="text-[9px] text-zinc-400 uppercase">Switches</div>
            <div className="text-xs font-bold text-white">400+</div>
          </div>
          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <Sun className="w-4 h-4 mx-auto text-amber-400" />
            <div className="text-[9px] text-zinc-400 uppercase">Dimmers</div>
            <div className="text-xs font-bold text-white">120+</div>
          </div>
          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <Zap className="w-4 h-4 mx-auto text-emerald-400" />
            <div className="text-[9px] text-zinc-400 uppercase">Scenes</div>
            <div className="text-xs font-bold text-white">1,024</div>
          </div>
          <div className="p-2.5 bg-surface border border-white/10 space-y-1">
            <Radio className="w-4 h-4 mx-auto text-sky-400" />
            <div className="text-[9px] text-zinc-400 uppercase">Sensors</div>
            <div className="text-xs font-bold text-white">Active</div>
          </div>
        </div>

        {/* Real-Time Energy & Sync Telemetry Monitor */}
        <div className="p-3 bg-surface-card border border-white/10 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
              Local Mesh & Cloud Dual Sync
            </div>
            <div className="font-display font-bold text-xs sm:text-sm text-white flex items-center gap-2">
              <span>Zigbee &bull; Z-Wave &bull; RS485 &bull; GCP</span>
            </div>
          </div>
          <div className="text-right font-mono">
            <div className="text-[9px] text-zinc-500">ENERGY MONITOR</div>
            <div className="text-xs font-bold text-volt">3.84 kWh &bull; Optimal</div>
          </div>
        </div>
      </div>

      {/* Bottom Hardware Architecture Badge */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-zinc-400">
        <span>Hardware Abstraction Layer (HAL)</span>
        <span className="text-white font-medium flex items-center gap-1">
          <Cloud className="w-3 h-3 text-volt" /> GCP Cloud Fallback
        </span>
      </div>
    </div>
  );
};

export default MedhaIoTVisual;
