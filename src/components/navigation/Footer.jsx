import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Phone, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateClock();
    const interval = setInterval(updateClock, 15000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F3EFE6] border-t border-[#1D1D1B]/20">
      {/* 3-Column Notebook Footer Grid (Matches Reference Image) */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Left: Reminder + Cute Skeleton Developer Mascot */}
        <div className="md:col-span-4 px-6 sm:px-8 py-8 border-b md:border-b-0 md:border-r border-[#1D1D1B]/20 flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#6E6A61]">
              REMINDER
            </div>
            <div className="text-sm font-bold text-[#1D1D1B] leading-snug">
              Ideas are cheap.
              <br />
              Clean architecture ships.
            </div>
            <div className="font-mono text-[10px] text-[#6E6A61]">
              Kerala, India &bull; {istTime || 'IST'}
            </div>
          </div>

          {/* Cute Retro Skeleton Mascot with Red Cap (from Reference!) */}
          <motion.svg
            viewBox="0 0 80 100"
            animate={{ y: [0, -5, 0], rotate: [-1.5, 2, -1.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.12, rotate: [0, -8, 8, 0] }}
            className="w-16 h-20 shrink-0 cursor-pointer"
            aria-hidden="true"
          >
            <rect x="26" y="14" width="28" height="8" rx="2" fill="#EE4B22" />
            <rect x="22" y="21" width="36" height="4" rx="2" fill="#1D1D1B" />
            <circle cx="40" cy="36" r="13" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="2" />
            <circle cx="35" cy="35" r="2.5" fill="#1D1D1B" />
            <circle cx="45" cy="35" r="2.5" fill="#1D1D1B" />
            <rect x="35" y="42" width="10" height="3" fill="#1D1D1B" />
            <line x1="40" y1="49" x2="40" y2="75" stroke="#1D1D1B" strokeWidth="3" />
            <line x1="28" y1="57" x2="52" y2="57" stroke="#1D1D1B" strokeWidth="2.5" />
            <line x1="28" y1="63" x2="52" y2="63" stroke="#1D1D1B" strokeWidth="2.5" />
            <line x1="40" y1="75" x2="32" y2="94" stroke="#1D1D1B" strokeWidth="2.5" />
            <line x1="40" y1="75" x2="48" y2="94" stroke="#1D1D1B" strokeWidth="2.5" />
          </motion.svg>
        </div>

        {/* Center: Marigold Yellow Highlight Block with Circular Stamp */}
        <div className="md:col-span-4 bg-[#F6B81D] px-6 sm:px-8 py-8 border-b md:border-b-0 md:border-r border-[#1D1D1B]/20 flex items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="font-sans font-extrabold text-sm tracking-tight uppercase text-[#1D1D1B]">
              ABDULLA.DEV
            </div>
            <p className="font-mono text-[11px] text-[#1D1D1B]/85 leading-relaxed max-w-[200px]">
              Flutter, Enterprise IoT &amp; Gemini AI notebook. Open to India &amp; Europe roles.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href="https://github.com/Rauf77" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-[#1D1D1B] hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/in/abdullarauf" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-[#1D1D1B] hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:abdullaraufputhenpurakkal@gmail.com" aria-label="Email" className="text-[#1D1D1B] hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="tel:+918589019102" aria-label="Phone" className="text-[#1D1D1B] hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Circular Dashed Stamp */}
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#1D1D1B] flex items-center justify-center text-center p-2 shrink-0 animate-spin-slow">
            <span className="font-mono text-[8px] font-bold uppercase leading-tight text-[#1D1D1B]">
              ALWAYS IN BETA &bull; OPEN SOURCE MINDSET
            </span>
          </div>
        </div>

        {/* Right: Index Links + Back to Top */}
        <div className="md:col-span-4 px-6 sm:px-8 py-8 flex items-end justify-between gap-4">
          <div className="space-y-1.5 font-mono text-[10px] uppercase tracking-wider text-[#1D1D1B]">
            <a href="#work" className="block hover:text-[#EE4B22]">PROJECTS</a>
            <a href="#games" className="block hover:text-[#EE4B22]">TECH ARCADE</a>
            <a href="#stack" className="block hover:text-[#EE4B22]">STACK MATRIX</a>
            <a href="#contact" className="block hover:text-[#EE4B22]">WORK WITH ME</a>
            <Link to="/admin" className="inline-flex items-center gap-1 font-bold text-[#1885D8] hover:text-[#EE4B22] pt-1">
              <ShieldCheck className="w-3 h-3" />
              <span>ADMIN CONSOLE</span>
            </Link>
            <div className="text-[#6E6A61] pt-2 text-[9px]">
              &copy; {new Date().getFullYear()} Abdulla Rauf.
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Bottom Micro Bar */}
      <div className="border-t border-[#1D1D1B]/20 px-6 sm:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#6E6A61] gap-2">
        <span>COLLECTING, CONNECTING, BUILDING.</span>
        <span>MADE WITH ☕ AND FLUTTER / MERN / GEMINI AI</span>
      </div>
    </footer>
  );
};

export default Footer;
