import React from 'react';
import { Smartphone, Bot, Cpu, Layers } from 'lucide-react';
import AnimatedCounter from '../components/common/AnimatedCounter';

const DOMAIN_CAPABILITIES = [
  {
    title: 'Mobile Architecture',
    tag: 'FLUTTER / DART',
    accent: 'bg-[#1885D8] text-white',
    icon: <Smartphone className="w-4 h-4" />,
    description:
      'Clean Architecture & deterministic BLoC state trees maintaining 99% crash-free sessions.',
  },
  {
    title: 'Artificial Intelligence',
    tag: 'GEMINI / LLMS',
    accent: 'bg-[#F27BA5] text-[#1D1D1B]',
    icon: <Bot className="w-4 h-4" />,
    description:
      'Google Gemini AI semantic candidate matching, resume entity parsing & contextual synthesis.',
  },
  {
    title: 'IoT & Hardware',
    tag: 'MQTT / ZIGBEE / RS485',
    accent: 'bg-[#EE4B22] text-white',
    icon: <Cpu className="w-4 h-4" />,
    description:
      'Scaling smart-home networks to 400+ endpoints with sub-20ms latency & 1,024 scenes.',
  },
  {
    title: 'Cloud & Full-Stack',
    tag: 'MERN / GCP / FIREBASE',
    accent: 'bg-[#F6B81D] text-[#1D1D1B]',
    icon: <Layers className="w-4 h-4" />,
    description:
      'Node.js, Express, MongoDB Atlas, Firebase Cloud Functions, GCP & Razorpay/Stripe billing.',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-16">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 bg-white border border-[#1D1D1B]/20 p-6">
        <div>
          <div className="font-bold text-3xl sm:text-4xl text-[#1D1D1B]">
            <AnimatedCounter target={4} suffix="+" />
          </div>
          <div className="font-mono text-[10px] uppercase text-[#6E6A61] mt-1">Years Building</div>
        </div>
        <div>
          <div className="font-bold text-3xl sm:text-4xl text-[#1885D8]">
            <AnimatedCounter target={10} suffix="+" />
          </div>
          <div className="font-mono text-[10px] uppercase text-[#6E6A61] mt-1">Live Products</div>
        </div>
        <div>
          <div className="font-bold text-3xl sm:text-4xl text-[#EE4B22]">
            <AnimatedCounter target={400} suffix="+" />
          </div>
          <div className="font-mono text-[10px] uppercase text-[#6E6A61] mt-1">IoT Endpoints</div>
        </div>
        <div>
          <div className="font-bold text-3xl sm:text-4xl text-[#2E9E5B]">
            <AnimatedCounter target={99} suffix="%" />
          </div>
          <div className="font-mono text-[10px] uppercase text-[#6E6A61] mt-1">Crash-Free Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {DOMAIN_CAPABILITIES.map((item, idx) => (
          <div key={idx} className="notebook-card p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className={`p-2 ${item.accent}`}>{item.icon}</span>
              <span className="font-mono text-[9px] font-bold uppercase text-[#6E6A61]">
                {item.tag}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-base text-[#1D1D1B]">{item.title}</h3>
              <p className="mt-1.5 text-xs text-[#6E6A61] leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
