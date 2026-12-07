import React, { useState } from 'react';
import { Menu, X, Gamepad2, Sparkles, User } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useAuth0 } from '../../context/Auth0Context';

const INDEX_LINKS = [
  { label: 'Featured', href: '#work' },
  { label: 'Stack (S-T-A-C-K)', href: '#stack' },
  { label: 'Tech Arcade', href: '#games' },
  { label: 'Experience', href: '#experience' },
  { label: 'IoT Lab', href: '#iot' },
  { label: 'Gemini AI', href: '#ai' },
  { label: 'Blog & Radar', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { setIsAICopilotOpen } = usePortfolio();
  const { isAuthenticated, user, setIsAuthModalOpen } = useAuth0();

  return (
    <header className="sticky top-0 z-40 bg-[#F3EFE6]/95 backdrop-blur-sm border-b border-[#1D1D1B]/20">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#F6B81D] focus:text-[#1D1D1B] font-mono text-xs font-bold"
      >
        Skip to main content
      </a>

      {/* 5-Cell Swiss Grid Header (Matches Reference Image) */}
      <div className="grid grid-cols-12 items-stretch min-h-[58px]">
        {/* Cell 1: Brand Mark */}
        <a
          href="#home"
          className="col-span-6 sm:col-span-4 lg:col-span-3 flex items-center gap-2.5 px-4 sm:px-6 border-r border-[#1D1D1B]/20 hover:bg-[#EAE3D5] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#1D1D1B] text-[#F3EFE6] font-mono text-[10px] font-bold">
            AR
          </span>
          <span className="font-sans font-bold text-base sm:text-lg tracking-tight text-[#1D1D1B]">
            abdulla<span className="text-[#6E6A61] font-mono text-xs font-normal">.DEV</span>
          </span>
        </a>

        {/* Cell 2: Public Notebook / Role */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-center px-5 border-r border-[#1D1D1B]/20 font-mono text-[10px] uppercase tracking-wider leading-snug">
          <div className="font-bold text-[#1D1D1B]">PUBLIC NOTEBOOK</div>
          <div className="text-[#6E6A61]">FLUTTER &bull; IOT &bull; GEMINI AI</div>
        </div>

        {/* Cell 3: Version / Status */}
        <div className="hidden lg:flex lg:col-span-2 flex-col justify-center px-5 border-r border-[#1D1D1B]/20 font-mono text-[10px] uppercase tracking-wider leading-snug">
          <div className="font-bold text-[#1D1D1B]">VERSION 4.0</div>
          <div className="text-[#6E6A61]">OPEN IN EU &amp; IN</div>
        </div>

        {/* Cell 4: Quick Arcade / Index */}
        <div className="hidden sm:flex sm:col-span-4 lg:col-span-2 items-center justify-between px-4 border-r border-[#1D1D1B]/20 font-mono text-[10px] uppercase tracking-wider">
          <a href="#games" className="inline-flex items-center gap-1.5 font-bold text-[#EE4B22] hover:text-[#1D1D1B]">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>ARCADE</span>
          </a>
          <button
            type="button"
            onClick={() => setIsAICopilotOpen(true)}
            className="inline-flex items-center gap-1 font-bold text-[#1885D8] hover:text-[#1D1D1B] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI</span>
          </button>
        </div>

        {/* Cell 5: Auth0 + Pill MENU Button */}
        <div className="col-span-6 sm:col-span-4 lg:col-span-2 flex items-center justify-end gap-2 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setIsAuthModalOpen(true)}
            aria-label={isAuthenticated ? 'Open Auth0 profile' : 'Open Auth0 login'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              isAuthenticated
                ? 'bg-[#2E9E5B] text-white hover:bg-[#1D1D1B]'
                : 'bg-[#EAE3D5] text-[#1D1D1B] hover:bg-[#F6B81D]'
            }`}
          >
            <User className="w-3 h-3" />
            <span className="hidden xl:inline max-w-[70px] truncate">
              {isAuthenticated ? user?.name?.split(' ')[0] || 'USER' : 'AUTH'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close index menu' : 'Open index menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#1D1D1B] bg-white hover:bg-[#F6B81D] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable Index Drawer */}
      {menuOpen && (
        <div className="bg-[#FFFFFF] border-t border-[#1D1D1B]/20 px-5 sm:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {INDEX_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="p-3 border border-[#1D1D1B]/20 hover:border-[#1D1D1B] hover:bg-[#F6B81D] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-colors"
              >
                <span>{item.label}</span>
                <span>&rarr;</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
