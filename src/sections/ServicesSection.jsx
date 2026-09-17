import React from 'react';
import { Smartphone, Cpu, Bot, Server, CheckCircle, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import Button from '../components/ui/Button';

const SERVICES = [
  {
    icon: <Smartphone className="w-8 h-8 text-volt" />,
    number: "01",
    title: "Cross-Platform Mobile Engineering",
    description:
      "Architecting enterprise iOS and Android applications in Flutter & Dart. Implementing Clean Architecture and BLoC state management to guarantee 99% crash-free sessions, seamless offline persistence, and fluid 60fps animations.",
    deliverables: [
      "Modular Clean Architecture (Domain, Data, Presentation)",
      "BLoC / Cubit deterministic state trees",
      "Offline-first SQLite & Firestore sync engines",
      "Automated CI/CD pipelines to App Store & Google Play",
    ],
  },
  {
    icon: <Cpu className="w-8 h-8 text-volt" />,
    number: "02",
    title: "IoT Systems & Hardware Communication",
    description:
      "Bridging the physical and digital world through high-throughput MQTT, Zigbee, Z-Wave, and RS485 protocols. Scaled platforms controlling over 400 smart endpoints with sub-20ms latency and local mesh autonomy.",
    deliverables: [
      "Hardware Abstraction Layers (HAL) for multi-protocol devices",
      "MQTT 5.0 pub/sub brokers & Dart isolate offloading",
      "Real-time energy telemetry & scene automation (1,000+ scenes)",
      "Firmware testing & connected-device debugging",
    ],
  },
  {
    icon: <Bot className="w-8 h-8 text-volt" />,
    number: "03",
    title: "AI Integration & Multimodal LLM Systems",
    description:
      "Supercharging mobile and web apps with Google Gemini AI and OpenAI SDKs. Building intelligent semantic matching systems, dynamic resume parsing, and autonomous conversational agents that reduce operational time by ~40%.",
    deliverables: [
      "Gemini AI API & Google AI Studio orchestration",
      "Semantic resume parsing & automated candidate scoring",
      "Deterministic structured JSON outputs & prompt tuning",
      "Secure backend AI proxy microservices with rate limits",
    ],
  },
  {
    icon: <Server className="w-8 h-8 text-volt" />,
    number: "04",
    title: "Full-Stack Cloud & Backend Architecture",
    description:
      "Engineering robust REST and WebSocket backends using Node.js, Express.js, MongoDB, and Firebase. Implementing role-based access control, Razorpay & Stripe subscriptions, and real-time push notification matrices.",
    deliverables: [
      "Scalable Express.js & MongoDB / Atlas schemas",
      "Firebase Cloud Functions, Firestore & FCM notifications",
      "Razorpay & Stripe recurring subscription billing",
      "Agile sprint delivery, code reviews & team mentoring",
    ],
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-obsidian-950 border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="05"
          kicker="Engineering Capabilities"
          title="WHAT I BUILD & DELIVER."
          subtitle="Enterprise-grade software engineering combining mobile craftsmanship, embedded IoT protocols, and artificial intelligence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => (
            <SpotlightCard key={idx} className="p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="p-3 bg-volt/10 border border-volt/30">
                  {srv.icon}
                </div>
                <span className="editorial-num text-4xl sm:text-5xl">
                  {srv.number}
                </span>
              </div>

              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                  {srv.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                  Core Deliverables
                </div>
                {srv.deliverables.map((deliv, di) => (
                  <div key={di} className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle className="w-3.5 h-3.5 text-volt flex-shrink-0" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-12 p-6 bg-surface-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-white text-base sm:text-lg uppercase">
              Need a technical lead or high-concurrency mobile architect?
            </div>
            <div className="font-mono text-xs text-zinc-400 mt-0.5">
              Available for full-time senior roles across India & Europe, and select consulting projects.
            </div>
          </div>
          <Button href="#contact" variant="volt" size="md">
            Discuss Your Project
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
