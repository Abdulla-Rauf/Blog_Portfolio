import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Button from '../ui/Button';

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'STACK', href: '#stack' },
  { label: 'WORK', href: '#work' },
  { label: 'IOT', href: '#iot' },
  { label: 'AI', href: '#ai' },
  { label: 'BLOG', href: '#blog' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian-950/90 backdrop-blur-md border-b border-white/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      {/* Skip to Content for Screen Readers & Keyboard Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D4FF00] focus:text-black font-mono text-xs font-bold shadow-2xl"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Logo / Name */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="Abdulla Rauf - Home">
          <span className="font-display font-black text-base sm:text-lg tracking-tight uppercase text-white group-hover:text-volt transition-colors">
            ABDULLA RAUF
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-offwhite-400 tracking-wider uppercase border-l border-white/15 pl-3">
            Mobile &bull; IoT &bull; AI
          </span>
        </a>

        {/* Right: Desktop Navigation Links + Small CTA */}
        <div className="hidden md:flex items-center gap-8">
          <nav aria-label="Main navigation" className="flex items-center gap-8">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="font-display text-xs font-bold uppercase tracking-widest text-offwhite-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[1.5px] after:bg-volt after:absolute after:bottom-0 after:left-0 after:transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4FF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Small CTA: Let's Talk */}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-black font-display text-xs font-black uppercase tracking-wider hover:bg-volt transition-all shadow-sm rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4FF00]"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-3">
          <a
            href="#contact"
            className="px-3 py-1.5 bg-white text-black font-display text-[11px] font-black uppercase tracking-wider hover:bg-volt"
          >
            Let's Talk
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white border border-white/15 hover:border-white/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4FF00]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div id="mobile-navigation-menu" className="md:hidden bg-obsidian-950 border-b border-white/10 px-6 py-8 space-y-6">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-4">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display font-black text-2xl uppercase tracking-tight text-white hover:text-volt py-1 border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-volt text-black font-display text-sm font-black uppercase tracking-wider"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
