import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Power, ShieldCheck, Terminal } from 'lucide-react';

const PROTOCOLS = [
  { name: 'MQTT 5.0', speed: '< 20ms', role: 'Real-time bi-directional telemetry bus connecting mobile apps to smart brokers.', color: 'bg-[#1885D8] text-white' },
  { name: 'Zigbee 3.0', speed: '250 kbps', role: 'Self-healing wireless mesh for sensors, switches, and scene triggers.', color: 'bg-[#2E9E5B] text-white' },
  { name: 'Z-Wave Plus', speed: '908 MHz', role: 'Interference-free radio layer for door locks and perimeter security.', color: 'bg-[#F27BA5] text-[#1D1D1B]' },
  { name: 'RS485 / Modbus', speed: '10 Mbps', role: 'Wired differential bus for HVAC, relay panels, and multi-channel dimmers.', color: 'bg-[#F6B81D] text-[#1D1D1B]' },
];

export const IotShowcaseSection = () => {
  const [activeZone, setActiveZone] = useState('living-room');
  const [dimmerLevel, setDimmerLevel] = useState(85);
  const [relayActive, setRelayActive] = useState(true);
  const [packetCount, setPacketCount] = useState(14820);
  const [latestPacket, setLatestPacket] = useState({
    topic: 'medha/zone/living_room/state',
    payload: { dimmer: 85, temp: 23.4, relay: 'ON', latency_ms: 14 },
  });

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
    <section id="iot" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-[#EE4B22] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
            EXPERIMENT // IOT LAB
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            CONNECTING THE <span className="font-serif italic font-normal">physical</span> WORLD.
          </h2>
        </div>

        <motion.div
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="px-3.5 py-1.5 bg-white border border-[#1D1D1B]/30 font-mono text-[11px] font-bold self-start lg:self-end inline-flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#2E9E5B] animate-ping" />
          <span>400+ ACTIVE ENDPOINTS</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#1D1D1B]/25 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#1D1D1B]/15 pb-3 font-mono text-xs">
              <span className="font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#EE4B22]" /> Hardware Telemetry Console
              </span>
              <span className="text-[#6E6A61] font-bold">PACKETS: {packetCount.toLocaleString()}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
              {[
                { id: 'living-room', label: '01: Living' },
                { id: 'master-suite', label: '02: Master' },
                { id: 'terrace-zone', label: '03: Perimeter' },
              ].map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZone(z.id)}
                  className={`py-2 px-3 border text-left font-bold cursor-pointer transition-colors ${
                    activeZone === z.id
                      ? 'bg-[#1885D8] text-white border-[#1D1D1B]'
                      : 'bg-[#F3EFE6] text-[#1D1D1B] border-[#1D1D1B]/20 hover:bg-[#F6B81D]'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#F3EFE6] border border-[#1D1D1B]/20 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-[#1885D8]" /> PWM Dimmer
                  </span>
                  <span className="text-[#EE4B22]">{dimmerLevel}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={dimmerLevel}
                  onChange={handleDimmerChange}
                  className="w-full accent-[#EE4B22] bg-white h-1.5 appearance-none cursor-pointer border border-[#1D1D1B]/30"
                />
              </div>

              <div className="p-4 bg-[#F3EFE6] border border-[#1D1D1B]/20 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <Power className="w-3.5 h-3.5 text-[#2E9E5B]" /> 16A Relay
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[10px] ${
                      relayActive ? 'bg-[#2E9E5B] text-white' : 'bg-white text-[#1D1D1B]'
                    }`}
                  >
                    {relayActive ? 'ENERGIZED' : 'OPEN'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleRelay}
                  className="notebook-btn w-full py-1.5 font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  {relayActive ? 'Switch OFF' : 'Energize Relay'}
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#1D1D1B] text-[#F3EFE6] font-mono text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-[#F6B81D] border-b border-white/15 pb-1.5">
                <span>TOPIC: {latestPacket.topic}</span>
                <span>{latestPacket.payload.latency_ms}ms</span>
              </div>
              <pre className="overflow-x-auto whitespace-pre leading-relaxed">
                {JSON.stringify(latestPacket.payload, null, 2)}
              </pre>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2.5 bg-[#F3EFE6] border border-[#1D1D1B]/15">
              <div className="font-bold text-lg">1,024</div>
              <div className="text-[9px] uppercase text-[#6E6A61]">Scenes</div>
            </div>
            <div className="p-2.5 bg-[#F6B81D] border border-[#1D1D1B]/20">
              <div className="font-bold text-lg">&lt; 20ms</div>
              <div className="text-[9px] uppercase font-bold">Latency</div>
            </div>
            <div className="p-2.5 bg-[#F3EFE6] border border-[#1D1D1B]/15">
              <div className="font-bold text-lg">100%</div>
              <div className="text-[9px] uppercase text-[#6E6A61]">Local Sync</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            {PROTOCOLS.map((proto, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                whileHover={{ x: 4 }}
                className="bg-white border border-[#1D1D1B]/25 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-base text-[#1D1D1B]">{proto.name}</span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold ${proto.color}`}>{proto.speed}</span>
                </div>
                <p className="text-xs text-[#6E6A61] leading-relaxed">{proto.role}</p>
              </motion.div>
            ))}
          </div>

          <div className="p-4 bg-[#F6B81D] border border-[#1D1D1B]/30 font-mono text-xs flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>
              <strong>Zero Cloud Dependency:</strong> Local socket fallback executes reliably offline.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IotShowcaseSection;
