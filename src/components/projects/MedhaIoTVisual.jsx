import React from 'react';
import { motion } from 'framer-motion';

export const MedhaIoTVisual = () => {
  return (
    <div className="w-full h-40 bg-[#F9F7F2] border border-[#1D1D1B]/15 p-3 flex items-center justify-center relative overflow-hidden select-none">
      {/* Node Graph Matching Reference Card 1 ("QuickLayers v1.2") with Live MQTT Node Pulse */}
      <svg viewBox="0 0 220 120" className="w-full h-full">
        <line x1="40" y1="30" x2="110" y2="55" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="110" y1="55" x2="180" y2="25" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="110" y1="55" x2="175" y2="85" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="40" y1="30" x2="55" y2="90" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="55" y1="90" x2="110" y2="55" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="110" y1="55" x2="120" y2="100" stroke="#1D1D1B" strokeWidth="1.5" />

        {/* Pulsing Center Broker Halo */}
        <motion.circle
          cx="110"
          cy="55"
          r="15"
          fill="none"
          stroke="#F6B81D"
          strokeWidth="2"
          animate={{ scale: [1, 1.35, 1], opacity: [0.85, 0.1, 0.85] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.circle
          cx="40"
          cy="30"
          r="8"
          fill="#EE4B22"
          stroke="#1D1D1B"
          strokeWidth="1.5"
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="110" cy="55" r="10" fill="#F6B81D" stroke="#1D1D1B" strokeWidth="1.5" />
        <motion.circle
          cx="180"
          cy="25"
          r="7"
          fill="#1885D8"
          stroke="#1D1D1B"
          strokeWidth="1.5"
          animate={{ y: [0, 2.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
        <motion.circle
          cx="175"
          cy="85"
          r="8"
          fill="#2E9E5B"
          stroke="#1D1D1B"
          strokeWidth="1.5"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />
        <motion.circle
          cx="55"
          cy="90"
          r="7"
          fill="#F27BA5"
          stroke="#1D1D1B"
          strokeWidth="1.5"
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        <circle cx="120" cy="100" r="6" fill="#1D1D1B" />
      </svg>
      <span className="absolute bottom-2 right-2 font-mono text-[9px] font-bold text-[#1D1D1B] bg-[#F6B81D] px-1.5 py-0.5">
        400+ NODES
      </span>
    </div>
  );
};

export default MedhaIoTVisual;
