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
  'CI/CD & STORE DEPLOYMENT',
  '99% CRASH-FREE SESSIONS',
];

export const MarqueeSection = () => {
  return (
    <div className="relative py-4 bg-obsidian-900 border-y border-white/10 overflow-hidden select-none">
      <div className="flex w-max animate-marquee">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center mx-6">
            <span className="font-display font-black text-sm sm:text-base uppercase tracking-widest text-zinc-300 hover:text-volt transition-colors">
              {item}
            </span>
            <span className="w-1.5 h-1.5 bg-volt rounded-full ml-6" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
