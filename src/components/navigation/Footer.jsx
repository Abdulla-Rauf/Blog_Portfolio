import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';
import Button from '../ui/Button';

export const Footer = () => {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-obsidian-950 border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Background Subtle Watermark */}
      <div className="absolute -bottom-10 right-0 pointer-events-none select-none opacity-[0.03] font-display font-black text-[18vw] leading-none text-white whitespace-nowrap">
        ABDULLA RAUF
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Editorial Callout */}
        <div className="border-b border-white/10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs text-volt uppercase tracking-widest mb-3">
                Let's Build The Future
              </div>
              <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter text-white leading-none">
                AVAILABLE FOR HIGH-IMPACT ROLES & RELOCATION.
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
              <Button href="#contact" variant="volt" size="lg" icon>
                Start A Conversation
              </Button>
              <div className="font-mono text-xs text-zinc-400">
                Kerala, India &bull; Europe Sponsorship Ready
              </div>
            </div>
          </div>
        </div>

        {/* Links & Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10 text-xs font-mono">
          {/* Col 1: Contact Direct */}
          <div>
            <div className="text-zinc-500 uppercase tracking-widest mb-4 font-bold">
              Direct Channels
            </div>
            <div className="space-y-2.5">
              <a
                href="mailto:abdullaraufputhenpurakkal@gmail.com"
                className="flex items-center gap-2 text-zinc-300 hover:text-volt transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-volt" />
                <span>abdullaraufputhenpurakkal@gmail.com</span>
              </a>
              <a
                href="tel:+918589019102"
                className="flex items-center gap-2 text-zinc-300 hover:text-volt transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-volt" />
                <span>+91 85890 19102</span>
              </a>
            </div>
          </div>

          {/* Col 2: Online Presences */}
          <div>
            <div className="text-zinc-500 uppercase tracking-widest mb-4 font-bold">
              Profiles & Code
            </div>
            <div className="space-y-2.5">
              <a
                href="https://github.com/Rauf77"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>github.com/Rauf77</span>
              </a>
              <a
                href="https://linkedin.com/in/abdullarauf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>linkedin.com/in/abdullarauf</span>
              </a>
            </div>
          </div>

          {/* Col 3: Location & Mobility */}
          <div>
            <div className="text-zinc-500 uppercase tracking-widest mb-4 font-bold">
              Mobility & Time
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-volt" />
                <span>Kerala, India (IST)</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Globe className="w-3.5 h-3.5 text-volt" />
                <span>Open to India & Europe Relocation</span>
              </div>
              <div className="text-zinc-400 mt-2">
                Local Time: <span className="text-white font-bold">{istTime || 'Loading...'}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Quick Jumps */}
          <div>
            <div className="text-zinc-500 uppercase tracking-widest mb-4 font-bold">
              Index
            </div>
            <div className="grid grid-cols-2 gap-2 text-zinc-400">
              <a href="#projects" className="hover:text-volt">Projects</a>
              <a href="#experience" className="hover:text-volt">Experience</a>
              <a href="#skills" className="hover:text-volt">Skills Matrix</a>
              <a href="#services" className="hover:text-volt">Services</a>
              <a href="#radar" className="hover:text-volt">Tech Radar</a>
              <a href="#blog" className="hover:text-volt">AI Blog</a>
              <Link to="/admin" className="hover:text-volt col-span-2 mt-1 text-[11px] text-zinc-500 hover:text-white flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-volt" />
                <span>Admin Console</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Abdulla Rauf. Engineered with MERN, Tailwind & Gemini AI.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-white/10 text-zinc-400 hover:text-volt hover:border-volt transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
