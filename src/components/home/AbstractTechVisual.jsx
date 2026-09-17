import React from 'react';
import { Smartphone, Cpu, Bot, Cloud, Code2, Wifi, Zap, Activity } from 'lucide-react';

export const AbstractTechVisual = () => {
  return (
    <div className="relative w-full max-w-[580px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Background Subtle Radar Orbit Rings */}
      <div className="absolute inset-0 rounded-full border border-white/5 animate-pulse-glow" />
      <div className="absolute inset-8 rounded-full border border-white/5" />
      <div className="absolute inset-20 rounded-full border border-white/10" />

      {/* Orbiting Tech Nodes */}
      {/* 1. IoT Hardware Node (Top Right) */}
      <div className="absolute -top-2 right-8 z-20 animate-float-slow">
        <div className="p-3.5 bg-obsidian-900 border border-white/15 shadow-xl flex items-center gap-3">
          <div className="w-8 h-8 bg-volt/10 border border-volt/30 flex items-center justify-center text-volt">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="font-mono text-[9px] text-volt uppercase tracking-wider font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-volt animate-ping" />
              <span>IoT & MQTT 5.0</span>
            </div>
            <div className="font-display font-bold text-xs text-white">
              400+ Smart Endpoints
            </div>
          </div>
        </div>
      </div>

      {/* 2. AI & Intelligence Node (Bottom Right) */}
      <div className="absolute bottom-6 right-4 z-20 animate-float-slow" style={{ animationDelay: '1.5s' }}>
        <div className="p-3.5 bg-obsidian-900 border border-white/15 shadow-xl flex items-center gap-3">
          <div className="w-8 h-8 bg-white/10 border border-white/20 flex items-center justify-center text-white">
            <Bot className="w-4 h-4 text-volt" />
          </div>
          <div>
            <div className="font-mono text-[9px] text-offwhite-400 uppercase tracking-wider font-bold">
              Gemini AI Integration
            </div>
            <div className="font-display font-bold text-xs text-white">
              Semantic Matching Engine
            </div>
          </div>
        </div>
      </div>

      {/* 3. Cloud / GCP Node (Top Left) */}
      <div className="absolute top-12 left-0 z-20 animate-float-slow" style={{ animationDelay: '2.5s' }}>
        <div className="p-3 bg-obsidian-900 border border-white/15 shadow-xl flex items-center gap-2.5">
          <Cloud className="w-4 h-4 text-volt" />
          <div className="font-mono text-[11px] text-zinc-300">
            GCP & Firebase &bull; 99% Crash-Free
          </div>
        </div>
      </div>

      {/* 4. Code / Architecture Node (Bottom Left) */}
      <div className="absolute -bottom-2 left-6 z-20 animate-float-slow" style={{ animationDelay: '0.8s' }}>
        <div className="p-3.5 bg-obsidian-950 border border-white/15 font-mono text-[11px] shadow-2xl space-y-1 max-w-[210px]">
          <div className="flex items-center justify-between text-[9px] text-zinc-500 border-b border-white/10 pb-1">
            <span className="flex items-center gap-1"><Code2 className="w-3 h-3 text-volt" /> CleanArch.dart</span>
            <span className="text-emerald-400">BUILD: PASS</span>
          </div>
          <div className="text-zinc-400 text-[10px] leading-tight">
            <span className="text-volt">BLoC</span>.emit(<span className="text-white">SuccessState</span>);
          </div>
        </div>
      </div>

      {/* Central Interactive Mobile / Flutter Geometric Device */}
      <div className="relative z-10 w-64 sm:w-72 h-[380px] sm:h-[420px] bg-obsidian-950 border border-white/20 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between">
        {/* Device Top Speaker & Sensor Bar */}
        <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-white/10 text-[9px] font-mono text-zinc-500">
          <span className="text-white font-semibold">AR-OS 26</span>
          <div className="w-12 h-1 bg-white/20 rounded-full" />
          <div className="flex items-center gap-1 text-volt">
            <Wifi className="w-3 h-3" />
            <span>60fps</span>
          </div>
        </div>

        {/* Device Screen Interior */}
        <div className="flex-1 py-3 px-1 flex flex-col justify-between space-y-3">
          {/* Card 1: Flutter Reactive UI */}
          <div className="p-3 bg-surface-card border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-volt uppercase tracking-wider">
                Flutter 3.x UI Tree
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 bg-white/30 rounded-none" />
              <div className="h-1.5 w-1/2 bg-white/15 rounded-none" />
            </div>
            <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <span>Isolate Workers</span>
              <span className="text-white font-bold">&lt; 16ms render</span>
            </div>
          </div>

          {/* Card 2: IoT Gateway Real-Time Telemetry */}
          <div className="p-3 bg-surface-card border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-zinc-300">Medha / Jaquar Sync</span>
              <span className="text-volt font-bold">ACTIVE</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
              <div className="p-1.5 bg-obsidian-900 border border-white/5">
                <div className="text-[8px] text-zinc-500">SCENES</div>
                <div className="text-xs font-bold text-white">1,024</div>
              </div>
              <div className="p-1.5 bg-obsidian-900 border border-white/5">
                <div className="text-[8px] text-zinc-500">DEVICES</div>
                <div className="text-xs font-bold text-white">120+</div>
              </div>
              <div className="p-1.5 bg-obsidian-900 border border-white/5">
                <div className="text-[8px] text-zinc-500">LATENCY</div>
                <div className="text-xs font-bold text-volt">18ms</div>
              </div>
            </div>
          </div>

          {/* Card 3: Gemini AI Semantic Parser */}
          <div className="p-2.5 bg-volt/10 border border-volt/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-volt" />
              <span className="font-mono text-[10px] text-white font-semibold">
                AI Match Precision
              </span>
            </div>
            <span className="font-mono text-xs font-bold text-volt">~40% Faster</span>
          </div>
        </div>

        {/* Device Bottom Home Bar */}
        <div className="pt-2 border-t border-white/10 flex justify-center">
          <div className="w-20 h-1 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default AbstractTechVisual;
