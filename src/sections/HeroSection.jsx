import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Gamepad2, ArrowRight } from 'lucide-react';

const STICKERS = [
  { id: 'arch', label: 'Clean Architecture (Domain / Data / UI)' },
  { id: 'cat', label: '99% Crash-Free Flutter Mascot' },
  { id: 'mug', label: 'Powered by Dart & Late-Night Coffee' },
  { id: 'probe', label: 'MQTT, Zigbee & RS485 Hardware Probe' },
  { id: 'calc', label: '400+ Smart IoT Endpoints Scaled' },
];

export const HeroSection = () => {
  const [hoveredSticker, setHoveredSticker] = useState(null);

  return (
    <section id="home" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-12 sm:py-16 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* LEFT COLUMN: Yellow Tag + Bold Notebook Statement + Italic List */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Yellow Tag Pill + Rotating Wireframe Globe */}
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ scale: 0.9, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              whileHover={{ rotate: -1, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="px-3 py-1 bg-[#F6B81D] text-[#1D1D1B] font-mono text-[11px] font-bold uppercase tracking-wider cursor-default"
            >
              FLUTTER &bull; IOT &bull; GEMINI AI
            </motion.span>
            <Globe className="w-5 h-5 text-[#6E6A61] stroke-[1.5] animate-spin-slow" />
          </div>

          {/* Uppercase Sans + Italic Serif Highlight (Matches Reference Image) */}
          <h1 className="font-display font-bold text-3xl sm:text-5xl xl:text-[52px] uppercase text-[#1D1D1B] leading-[1.06] tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.35 }}
              className="block"
            >
              FLUTTER APPS,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.35 }}
              className="block"
            >
              IOT MESHES, AI ENGINES,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.19, duration: 0.35 }}
              className="block"
            >
              STRANGE USEFUL SYSTEMS,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.35 }}
              className="block"
            >
              AND <span className="font-serif italic font-normal lowercase">unfinished</span>{' '}
              BUSINESS.
            </motion.span>
          </h1>

          {/* Italic Serif Collecting/Connecting/Building List */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.32, duration: 0.4 }}
              className="font-serif italic text-lg sm:text-xl text-[#4A4944] leading-snug"
            >
              <span className="font-mono not-italic text-sm mr-2 text-[#1D1D1B]">+</span>
              collecting
              <div className="pl-5">connecting</div>
              <div className="pl-5">building</div>
            </motion.div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                href="#games"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#EE4B22] text-white font-mono text-xs font-bold uppercase hover:bg-[#1D1D1B] transition-colors"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Play Tech Games</span>
              </motion.a>
              <motion.a
                href="#work"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="notebook-btn inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase group"
              >
                <span>View Work</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Draggable & Bouncing Retro Tech Stickers (Matches Reference) */}
        <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[340px] flex items-center justify-center select-none">
          {/* Tooltip Bar */}
          <AnimatePresence mode="wait">
            {hoveredSticker ? (
              <motion.div
                key={hoveredSticker}
                initial={{ opacity: 0, y: -6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.94 }}
                transition={{ duration: 0.16 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 z-30 px-3 py-1 bg-[#1D1D1B] text-[#F3EFE6] font-mono text-[10px] uppercase whitespace-nowrap"
              >
                {STICKERS.find((s) => s.id === hoveredSticker)?.label}
              </motion.div>
            ) : (
              <motion.span
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.55 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-0 right-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6E6A61]"
              >
                [ DRAG STICKERS ]
              </motion.span>
            )}
          </AnimatePresence>

          {/* Yellow Star (Top Rotating) */}
          <motion.svg
            viewBox="0 0 40 40"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 absolute top-2 left-1/2 -translate-x-8 text-[#F6B81D]"
            aria-hidden="true"
          >
            <path d="M20 2 L20 38 M2 20 L38 20 M7 7 L33 33 M33 7 L7 33" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          </motion.svg>

          {/* Blue Diamond (Top Right) */}
          <motion.svg
            viewBox="0 0 40 40"
            animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-8 h-8 absolute top-6 right-24"
            aria-hidden="true"
          >
            <polygon points="10,12 30,12 36,20 20,34 4,20" fill="#89C4F4" stroke="#1D1D1B" strokeWidth="1.5" />
            <line x1="4" y1="20" x2="36" y2="20" stroke="#1D1D1B" strokeWidth="1" />
          </motion.svg>

          {/* Drifting Cloud (Top Far Right) */}
          <motion.svg
            viewBox="0 0 60 40"
            animate={{ x: [0, 7, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-9 absolute top-14 right-2"
            aria-hidden="true"
          >
            <path d="M14 32 H46 A9 9 0 0 0 47 14 A12 12 0 0 0 24 10 A10 10 0 0 0 14 32 Z" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
          </motion.svg>

          {/* Sticker 1: Clean Arch Rubik's Cube (Draggable Spring Sticker) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            animate={{ y: [0, -8, 0], rotate: [-2, 3, -2] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15, rotate: 8, zIndex: 25 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing', zIndex: 30 }}
            onMouseEnter={() => setHoveredSticker('arch')}
            onMouseLeave={() => setHoveredSticker(null)}
            className="absolute top-12 left-8 sm:left-16 cursor-grab"
          >
            <svg viewBox="0 0 64 64" className="w-16 h-16">
              <polygon points="32,6 56,18 32,30 8,18" fill="#F6B81D" stroke="#1D1D1B" strokeWidth="2" />
              <polygon points="8,18 32,30 32,56 8,44" fill="#1885D8" stroke="#1D1D1B" strokeWidth="2" />
              <polygon points="56,18 32,30 32,56 56,44" fill="#EE4B22" stroke="#1D1D1B" strokeWidth="2" />
              <rect x="26" y="13" width="12" height="7" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1" />
              <rect x="14" y="29" width="10" height="10" fill="#F27BA5" stroke="#1D1D1B" strokeWidth="1" />
              <rect x="38" y="31" width="10" height="10" fill="#F6B81D" stroke="#1D1D1B" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* Sticker 2: Cute Black Cat (99% Crash-Free) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            animate={{ y: [0, -7, 0], rotate: [1, -3, 1] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            whileHover={{ scale: 1.15, rotate: -6, zIndex: 25 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing', zIndex: 30 }}
            onMouseEnter={() => setHoveredSticker('cat')}
            onMouseLeave={() => setHoveredSticker(null)}
            className="absolute top-20 right-14 sm:right-20 cursor-grab"
          >
            <svg viewBox="0 0 64 76" className="w-16 h-20">
              <polygon points="18,22 22,8 30,18" fill="#1D1D1B" />
              <polygon points="46,22 42,8 34,18" fill="#1D1D1B" />
              <circle cx="32" cy="26" r="13" fill="#1D1D1B" />
              <circle cx="27" cy="25" r="2.2" fill="#F6B81D" />
              <circle cx="37" cy="25" r="2.2" fill="#F6B81D" />
              <ellipse cx="32" cy="50" rx="14" ry="16" fill="#1D1D1B" />
              <path d="M44 56 Q58 52 54 38" fill="none" stroke="#1D1D1B" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Pink Heart Pulse */}
          <motion.svg
            viewBox="0 0 32 32"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-7 absolute top-1/2 right-4 text-[#F27BA5]"
            aria-hidden="true"
          >
            <path d="M16 27 C16 27 4 19 4 11 A6 6 0 0 1 16 8 A6 6 0 0 1 28 11 C28 19 16 27 16 27 Z" fill="currentColor" />
          </motion.svg>

          {/* Sticker 3: Yellow Glasses Coffee Mug (Dart) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
            whileHover={{ scale: 1.15, rotate: 6, zIndex: 25 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing', zIndex: 30 }}
            onMouseEnter={() => setHoveredSticker('mug')}
            onMouseLeave={() => setHoveredSticker(null)}
            className="absolute bottom-14 left-6 sm:left-12 cursor-grab"
          >
            <svg viewBox="0 0 64 56" className="w-16 h-14">
              <path d="M46 22 H54 A6 6 0 0 1 54 36 H46" fill="none" stroke="#F6B81D" strokeWidth="5" />
              <rect x="12" y="14" width="36" height="32" rx="4" fill="#F6B81D" stroke="#1D1D1B" strokeWidth="2" />
              <circle cx="24" cy="29" r="5" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.8" />
              <circle cx="36" cy="29" r="5" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.8" />
              <line x1="29" y1="29" x2="31" y2="29" stroke="#1D1D1B" strokeWidth="1.8" />
              <circle cx="24" cy="29" r="1.6" fill="#1D1D1B" />
              <circle cx="36" cy="29" r="1.6" fill="#1D1D1B" />
            </svg>
          </motion.div>

          {/* Sticker 4: Green Hardware Probe (MQTT / RS485) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            animate={{ y: [0, -5, 0], rotate: [2, -2, 2] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            whileHover={{ scale: 1.15, rotate: -8, zIndex: 25 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing', zIndex: 30 }}
            onMouseEnter={() => setHoveredSticker('probe')}
            onMouseLeave={() => setHoveredSticker(null)}
            className="absolute bottom-2 left-28 sm:left-36 cursor-grab"
          >
            <svg viewBox="0 0 80 60" className="w-20 h-14">
              <rect x="12" y="32" width="38" height="16" rx="4" fill="#2E9E5B" stroke="#1D1D1B" strokeWidth="2" />
              <rect x="38" y="14" width="12" height="22" rx="2" fill="#2E9E5B" stroke="#1D1D1B" strokeWidth="2" />
              <rect x="41" y="4" width="6" height="12" fill="#DDD6C7" stroke="#1D1D1B" strokeWidth="1.5" />
            </svg>
          </motion.div>

          {/* Sticker 5: Orange Retro Calculator ("400" IoT Nodes) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.45}
            animate={{ y: [0, -7, 0], rotate: [-1.5, 2.5, -1.5] }}
            transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            whileHover={{ scale: 1.15, rotate: 7, zIndex: 25 }}
            whileDrag={{ scale: 1.2, cursor: 'grabbing', zIndex: 30 }}
            onMouseEnter={() => setHoveredSticker('calc')}
            onMouseLeave={() => setHoveredSticker(null)}
            className="absolute bottom-8 right-6 sm:right-12 cursor-grab"
          >
            <svg viewBox="0 0 56 68" className="w-14 h-16">
              <rect x="6" y="4" width="44" height="60" rx="6" fill="#EE4B22" stroke="#1D1D1B" strokeWidth="2" />
              <rect x="12" y="10" width="32" height="16" fill="#1D1D1B" />
              <text x="28" y="22" textAnchor="middle" fill="#F6B81D" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fontWeight="700">
                400
              </text>
              {[32, 42, 52].map((y) =>
                [14, 24, 34].map((x) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" rx="1" fill="#F3EFE6" stroke="#1D1D1B" strokeWidth="1" />
                ))
              )}
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
