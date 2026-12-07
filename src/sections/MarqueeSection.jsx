import React from 'react';

const ITEMS = [
  'FLUTTER & DART',
  'CLEAN ARCHITECTURE',
  'BLOC & CUBIT',
  'MQTT / ZIGBEE / RS485',
  'GOOGLE GEMINI AI',
  'FIREBASE & GCP',
  'NODE.JS & MONGODB',
  '400+ SMART ENDPOINTS',
  'RAZORPAY & STRIPE',
  '99% CRASH-FREE SESSIONS',
];

const DOT_COLORS = ['#F27BA5', '#F6B81D', '#EE4B22', '#1885D8', '#2E9E5B'];

export const MarqueeSection = () => {
  return (
    <div className="relative border-b border-[#1D1D1B]/20 select-none overflow-hidden hover-pause">
      {/* Signature 5-Color TAPER Top Rule */}
      <div className="grid grid-cols-5 h-1.5 w-full">
        <div className="bg-[#F27BA5]" />
        <div className="bg-[#F6B81D]" />
        <div className="bg-[#EE4B22]" />
        <div className="bg-[#1885D8]" />
        <div className="bg-[#2E9E5B]" />
      </div>

      {/* Crisp Retro Notebook Ticker Tape */}
      <div className="bg-[#1D1D1B] text-[#F3EFE6] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center mx-5 group">
              <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#F3EFE6] group-hover:text-[#F6B81D] transition-colors">
                {item}
              </span>
              <span
                className="w-2 h-2 ml-5 rotate-45 inline-block transition-transform duration-300 group-hover:rotate-180"
                style={{ backgroundColor: DOT_COLORS[idx % DOT_COLORS.length] }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeSection;
