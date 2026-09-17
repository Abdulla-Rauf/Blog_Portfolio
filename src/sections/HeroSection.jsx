import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import AbstractTechVisual from '../components/home/AbstractTechVisual';

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 bg-editorial-grid overflow-hidden border-b border-white/10 selection:bg-[#D4FF00] selection:text-black"
    >
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Identity & Specific Titles */}
            <div className="space-y-2">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-black text-xs sm:text-sm tracking-widest text-offwhite-400 uppercase flex items-center gap-2"
              >
                <span>SECTION 01 / HERO</span>
                <span className="text-zinc-600">&bull;</span>
                <span className="text-white">ABDULLA RAUF</span>
              </motion.div>

              {/* Roles Badge Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs text-offwhite-300">
                <span className="px-2.5 py-1 bg-surface border border-white/10 text-white">
                  Flutter Developer
                </span>
                <span className="text-zinc-600">&bull;</span>
                <span className="px-2.5 py-1 bg-surface border border-white/10 text-white">
                  Mobile Software Engineer
                </span>
                <span className="text-zinc-600">&bull;</span>
                <span className="px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30 text-[#D4FF00] font-bold">
                  IoT & AI Integration
                </span>
              </div>
            </div>

            {/* Primary Statement: Exact requested headline "BUILDING DIGITAL PRODUCTS." */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-[88px] xl:text-[104px] uppercase tracking-tightest text-white leading-[0.92]"
            >
              BUILDING DIGITAL PRODUCTS.
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-offwhite-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-sans font-normal"
            >
              Flutter developer with 4+ years of hands-on experience architecting cross-platform mobile apps, enterprise IoT networks, AI-driven platforms, and full-stack solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-display text-xs sm:text-sm font-black uppercase tracking-wider hover:bg-[#D4FF00] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg select-none"
              >
                <span>VIEW SELECTED WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-surface border border-white/20 text-white font-display text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[#D4FF00] hover:text-[#D4FF00] hover:scale-[1.02] active:scale-[0.98] transition-all select-none"
              >
                <span>LET'S TALK</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Abstract Technology Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center"
          >
            <AbstractTechVisual />
          </motion.div>
        </div>
      </div>

      {/* Bottom Animated Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 flex items-center justify-between font-mono text-xs text-offwhite-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-ping" />
          <span className="uppercase tracking-widest text-zinc-400">Open to Relocation &bull; India & Europe</span>
        </div>

        <a
          href="#about"
          className="flex items-center gap-2 hover:text-white transition-colors uppercase tracking-widest text-zinc-400"
        >
          <span>SCROLL STORY</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#D4FF00]" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
