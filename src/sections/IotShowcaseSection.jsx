import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Radio,
  Wifi,
  Activity,
  Sliders,
  Power,
  ShieldCheck,
  Zap,
  Layers,
  ArrowUpRight,
  Terminal,
} from 'lucide-react';

const PROTOCOLS = [
  {
    name: 'MQTT 5.0',
    type: 'PUB/SUB BROKER',
    speed: '< 20ms Latency',
    role: 'Primary real-time bi-directional telemetry message bus connecting mobile apps to smart cloud and local brokers.',
    status: 'ACTIVE MESH',
  },
  {
    name: 'Zigbee 3.0',
    type: 'LOW-POWER MESH',
    speed: '250 kbps',
    role: 'Self-healing local mesh network for battery-operated environmental sensors, motion detectors, and scene triggers.',
    status: 'SYNCHRONIZED',
  },
  {
    name: 'Z-Wave Plus',
    type: 'SUB-GHZ WIRELESS',
    speed: '908.42 MHz',
    role: 'Zero-interference radio frequency layer dedicated to high-security smart door locks, sirens, and perimeter access.',
    status: 'SECURE LINK',
  },
  {
    name: 'RS485 / Modbus',
    type: 'INDUSTRIAL SERIAL',
    speed: 'Up to 10 Mbps',
    role: 'Differential wired bus infrastructure for commercial HVAC, relay panels, multi-channel lighting dimmers, and power meters.',
    status: 'WIRED BUS',
  },
];

export const IotShowcaseSection = () => {
  const [activeZone, setActiveZone] = useState('living-room');
  const [dimmerLevel, setDimmerLevel] = useState(85);
  const [rgbColor, setRgbColor] = useState('#D4FF00');
  const [relayActive, setRelayActive] = useState(true);
  const [packetCount, setPacketCount] = useState(14820);
  const [latestPacket, setLatestPacket] = useState({
    topic: 'medha/zone/living_room/state',
    payload: { dimmer: 85, temp: 23.4, relay: 'ON', latency_ms: 14 },
  });

  // Simulated live telemetry pulses
  useEffect(() => {
    const interval = setInterval(() => {
      setPacketCount((prev) => prev + 1);
      setLatestPacket((prev) => ({
        ...prev,
        payload: {
          ...prev.payload,
          temp: +(23.0 + Math.random() * 0.8).toFixed(1),
          latency_ms: Math.floor(12 + Math.random() * 8),
        },
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDimmerChange = (e) => {
    const val = Number(e.target.value);
    setDimmerLevel(val);
    setLatestPacket({
      topic: `medha/zone/${activeZone}/actuator/dimmer`,
      payload: { dimmer: val, temp: 23.4, relay: relayActive ? 'ON' : 'OFF', latency_ms: 12 },
    });
  };

  const handleToggleRelay = () => {
    const nextState = !relayActive;
    setRelayActive(nextState);
    setLatestPacket({
      topic: `medha/zone/${activeZone}/actuator/relay`,
      payload: { dimmer: dimmerLevel, temp: 23.4, relay: nextState ? 'ON' : 'OFF', latency_ms: 11 },
    });
  };

  return (
    <section
      id="iot"
      className="py-28 sm:py-36 bg-[#060608] text-white border-b border-white/10 relative overflow-hidden selection:bg-[#D4FF00] selection:text-black"
    >
      {/* Background radial accent */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-[#D4FF00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 06 / IOT SHOWCASE
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Embedded Hardware Communication & Protocol Architecture
          </span>
        </div>

        {/* Section Heading: Exact requested "CONNECTING THE PHYSICAL WORLD." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[76px] uppercase tracking-tight text-white leading-none max-w-5xl">
              CONNECTING THE PHYSICAL WORLD.
            </h2>
            <p className="mt-4 text-neutral-300 text-sm sm:text-base max-w-2xl font-sans">
              Bridging embedded microcontrollers, industrial serial lines, and wireless mesh networks with real-time Flutter mobile applications.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
            <span className="text-neutral-300">
              Live Mesh Status: <strong className="text-white">400+ Active Endpoints</strong>
            </span>
          </div>
        </div>

        {/* Core Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Interactive Hardware Telemetry Workbench */}
          <div className="lg:col-span-7 rounded-2xl bg-neutral-900/50 border border-neutral-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-[#D4FF00]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                    Hardware Control & Telemetry Simulation
                  </span>
                </div>
                <div className="font-mono text-[11px] text-neutral-500">
                  Packets: <span className="text-white font-bold">{packetCount.toLocaleString()}</span>
                </div>
              </div>

              {/* Zone Selector */}
              <div className="space-y-2 mb-6">
                <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  Select Active Mesh Zone
                </label>
                <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                  {[
                    { id: 'living-room', label: 'Zone 01: Living Suite' },
                    { id: 'master-suite', label: 'Zone 02: Executive Suite' },
                    { id: 'terrace-zone', label: 'Zone 03: Perimeter Mesh' },
                  ].map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setActiveZone(z.id)}
                      className={`py-2 px-3 rounded-lg border text-left transition-all ${
                        activeZone === z.id
                          ? 'bg-white text-black font-bold border-white shadow-md'
                          : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Actuator Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {/* Dimmer Slider */}
                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#D4FF00]" /> PWM Dimmer Channel
                    </span>
                    <span className="text-white font-bold">{dimmerLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={dimmerLevel}
                    onChange={handleDimmerChange}
                    className="w-full accent-[#D4FF00] bg-neutral-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="text-[10px] font-mono text-neutral-500 flex justify-between">
                    <span>0% (OFF)</span>
                    <span>50%</span>
                    <span>100% (FULL)</span>
                  </div>
                </div>

                {/* Relay Switch */}
                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Power className="w-3.5 h-3.5 text-[#D4FF00]" /> 16A High-Voltage Relay
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        relayActive
                          ? 'bg-[#D4FF00]/20 text-[#D4FF00] border border-[#D4FF00]/40'
                          : 'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      {relayActive ? 'ENERGIZED' : 'OPEN'}
                    </span>
                  </div>
                  <button
                    onClick={handleToggleRelay}
                    className={`w-full py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider transition-all font-bold ${
                      relayActive
                        ? 'bg-neutral-800 hover:bg-neutral-700 text-white'
                        : 'bg-[#D4FF00] text-black hover:bg-[#D4FF00]/90 shadow-md'
                    }`}
                  >
                    {relayActive ? 'Switch Relay OFF' : 'Energize Relay'}
                  </button>
                </div>
              </div>

              {/* Real-Time Telemetry Terminal */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between text-[10px] text-neutral-500 uppercase tracking-widest border-b border-neutral-800 pb-2 mb-2">
                  <span>MQTT Broker Topic: {latestPacket.topic}</span>
                  <span className="text-[#D4FF00]">{latestPacket.payload.latency_ms}ms roundtrip</span>
                </div>
                <div className="text-neutral-300 overflow-x-auto whitespace-pre leading-relaxed">
                  {JSON.stringify(latestPacket.payload, null, 2)}
                </div>
              </div>
            </div>

            {/* Architecture Guarantee Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neutral-800/80 text-center font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800">
                <div className="text-lg font-bold text-white">1,024</div>
                <div className="text-[10px] text-neutral-400 uppercase">Scene Presets</div>
              </div>
              <div className="p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800">
                <div className="text-lg font-bold text-[#D4FF00]">&lt; 20ms</div>
                <div className="text-[10px] text-neutral-400 uppercase">Command Latency</div>
              </div>
              <div className="p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800">
                <div className="text-lg font-bold text-white">100%</div>
                <div className="text-[10px] text-neutral-400 uppercase">Local Autonomy</div>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Protocol Network Breakdown */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              {PROTOCOLS.map((proto, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-[#D4FF00]/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-black text-base text-white group-hover:text-[#D4FF00] transition-colors">
                        {proto.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">
                        {proto.type}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#D4FF00] font-bold">
                      {proto.speed}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed font-sans mb-3">
                    {proto.role}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-800/80">
                    <span>Protocol Layer</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {proto.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Offline-First Autonomy Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-950 border border-neutral-800 font-mono text-xs flex items-center gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#D4FF00] shrink-0" />
              <div className="text-neutral-300 text-xs">
                <strong className="text-white">Zero Cloud Dependency:</strong> Local gateway socket fallback ensures home automation executes reliably even when external WAN internet is offline.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IotShowcaseSection;
