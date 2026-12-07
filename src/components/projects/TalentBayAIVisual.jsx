import React from 'react';
import { motion } from 'framer-motion';

export const TalentBayAIVisual = () => {
  return (
    <div className="w-full h-40 bg-[#FAF8F3] border border-[#1D1D1B]/15 p-3 flex items-center justify-center relative overflow-hidden select-none">
      {/* Sketchbook Line-Art Matching Reference Card 2 ("Daily Sketch") with Live AI Match Meter */}
      <svg viewBox="0 0 220 120" className="w-full h-full">
        <rect x="25" y="18" width="170" height="86" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="25" y1="36" x2="195" y2="36" stroke="#1D1D1B" strokeWidth="1" />
        <motion.circle
          cx="36"
          cy="27"
          r="3"
          fill="#F27BA5"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.circle
          cx="46"
          cy="27"
          r="3"
          fill="#F6B81D"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
        />
        <motion.circle
          cx="56"
          cy="27"
          r="3"
          fill="#1885D8"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.6 }}
        />
        <text x="110" y="64" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fontWeight="700" fill="#1D1D1B">
          GEMINI AI MATCH: 96.8%
        </text>
        <rect x="50" y="74" width="120" height="12" fill="#EAE3D5" stroke="#1D1D1B" strokeWidth="1" />
        <motion.rect
          x="50"
          y="74"
          height="12"
          fill="#F6B81D"
          stroke="#1D1D1B"
          strokeWidth="1"
          animate={{ width: [72, 108, 96] }}
          transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </svg>
      <span className="absolute bottom-2 right-2 font-mono text-[9px] font-bold text-[#1D1D1B] bg-[#F27BA5] px-1.5 py-0.5">
        ~40% FASTER
      </span>
    </div>
  );
};

export default TalentBayAIVisual;
