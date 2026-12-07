import React from 'react';
import { motion } from 'framer-motion';

export const EduSynERPVisual = () => {
  return (
    <div className="w-full h-40 bg-[#1D1D1B] border border-[#1D1D1B] p-3 flex items-center justify-center relative overflow-hidden select-none">
      {/* Dark 3D Geometric Shapes Matching Reference Card 3 ("Noise Field") with Kinetic Sway */}
      <svg viewBox="0 0 220 120" className="w-full h-full">
        <motion.polygon
          points="35,78 52,44 69,78"
          fill="#1885D8"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.rect
          x="76"
          y="48"
          width="26"
          height="26"
          fill="#EE4B22"
          animate={{ y: [0, 4, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
          style={{ originX: '89px', originY: '61px' }}
        />
        <motion.circle
          cx="126"
          cy="61"
          r="14"
          fill="#2E9E5B"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        <motion.polygon
          points="154,44 174,55 174,77 154,88 138,77 138,55"
          fill="#F27BA5"
          opacity="0.85"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        />
        <motion.circle
          cx="192"
          cy="61"
          r="13"
          fill="#F6B81D"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        />
      </svg>
      <span className="absolute bottom-2 right-2 font-mono text-[9px] font-bold text-[#1D1D1B] bg-[#F3EFE6] px-1.5 py-0.5">
        4 ROLES + GPS
      </span>
    </div>
  );
};

export default EduSynERPVisual;
