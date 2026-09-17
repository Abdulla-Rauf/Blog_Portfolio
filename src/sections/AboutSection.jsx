import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Bot, Cpu, Layers, Server, Cloud, CheckCircle2, ArrowRight } from 'lucide-react';
import AnimatedCounter from '../components/common/AnimatedCounter';

const EXPERIENCE_ITEMS = [
  'Enterprise IoT automation',
  'AI-driven recruitment platform',
  'Real-time GPS school ERP',
  'Cross-platform Flutter & Dart',
  'Clean Architecture & BLoC/Cubit',
  'Node.js & Express REST APIs',
  'MongoDB Atlas & Mongoose',
  'Google Gemini AI integration',
  'Firebase Firestore, Auth & FCM',
  'Hardware MQTT & Zigbee protocols',
  'Stripe & Razorpay subscriptions',
  'Production CI/CD pipelines',
];

const DOMAIN_CAPABILITIES = [
  {
    title: 'Mobile Architecture',
    tag: 'FLUTTER / DART',
    icon: <Smartphone className="w-5 h-5 text-[#D4FF00]" />,
    description:
      'Engineered cross-platform applications adhering to Clean Architecture (Domain, Data, Presentation) and deterministic BLoC state trees. Maintaining 99% crash-free sessions across hundreds of device models.',
  },
  {
    title: 'Artificial Intelligence',
    tag: 'GEMINI / LLMS',
    icon: <Bot className="w-5 h-5 text-[#D4FF00]" />,
    description:
      'Production integration of Google Gemini AI for multimodal semantic candidate matching, dynamic resume entity parsing, automated tech categorization, and contextual intelligence.',
  },
  {
    title: 'IoT & Hardware Systems',
    tag: 'MQTT / ZIGBEE / RS485',
    icon: <Cpu className="w-5 h-5 text-[#D4FF00]" />,
    description:
      'Bridging physical embedded devices with mobile platforms. Scaled systems controlling 400+ endpoints with sub-20ms latency, local mesh synchronization, and 1,024 scene presets.',
  },
  {
    title: 'Modern Web & Cloud',
    tag: 'MERN / GCP / FIREBASE',
    icon: <Layers className="w-5 h-5 text-[#D4FF00]" />,
    description:
      'Full-stack cloud infrastructure utilizing Node.js, Express, MongoDB Atlas, Firebase Cloud Functions, and GCP with automated deployments and recurring subscription billing.',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-28 sm:py-36 bg-obsidian-950 border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 sm:mb-20 max-w-4xl"
        >
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#D4FF00] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#D4FF00]" />
            <span>SECTION 02 / INTRODUCTION</span>
          </div>

          {/* Exact requested headline: "Mobile. AI. IoT. Web." */}
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[76px] uppercase tracking-tight text-white leading-none mb-6">
            Mobile. AI. IoT. Web.
          </h2>

          <p className="text-lg sm:text-2xl text-neutral-300 font-sans leading-relaxed font-light">
            Abdulla Rauf is a senior mobile engineer operating at the convergence of <strong className="text-white font-semibold">high-performance Flutter apps</strong>, <strong className="text-[#D4FF00] font-semibold">embedded hardware protocols</strong>, and <strong className="text-white font-semibold">generative AI intelligence</strong>.
          </p>
        </motion.div>

        {/* Narrative & Metric Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-offwhite-300 text-base sm:text-lg leading-relaxed font-sans">
              With 4+ years of hands-on software development across enterprise smart-home networks, AI-powered hiring platforms, and school ERP ecosystems, Abdulla crafts software with architectural discipline. He has led mobile engineering teams, mentored junior developers, and maintained strict Clean Architecture standards.
            </p>

            <p className="text-offwhite-400 text-sm sm:text-base leading-relaxed font-sans">
              Whether orchestrating 400+ IoT nodes over high-throughput MQTT brokers or engineering Google Gemini multimodal pipelines, the engineering focus is unwavering: deterministic state, sub-second latency, and fluid 60fps user experience.
            </p>

            {/* Core Domain Skills Pills */}
            <div className="pt-4 space-y-3">
              <div className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                Core Engineering Capabilities:
              </div>
              <div className="flex flex-wrap gap-2">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:border-[#D4FF00]/50 hover:text-white transition-all"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#D4FF00]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Mobility & Availability Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 p-8 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 backdrop-blur-sm space-y-6"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-[#D4FF00] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
              <span>MOBILITY & AVAILABILITY</span>
            </div>

            <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-tight">
              Open to Relocation
            </h3>

            <p className="text-neutral-300 text-sm leading-relaxed">
              Based in Kerala, India. Actively exploring senior engineering, tech lead, and architect roles across <strong className="text-white font-semibold">India</strong> and <strong className="text-white font-semibold">Europe</strong> (visa sponsorship required for Europe).
            </p>

            <div className="pt-4 border-t border-neutral-800 grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <span className="text-neutral-500 block text-[10px] uppercase">TIMEZONE</span>
                <span className="text-white font-bold">IST (UTC+5:30)</span>
              </div>
              <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <span className="text-neutral-500 block text-[10px] uppercase">LANGUAGES</span>
                <span className="text-white font-bold">English &bull; Malayalam</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Counters */}
        <div className="py-16 border-b border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border-l-2 border-[#D4FF00] pl-4 space-y-1"
            >
              <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white">
                <AnimatedCounter target={4} suffix="+" />
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                Years Building
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border-l-2 border-neutral-700 pl-4 space-y-1"
            >
              <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white">
                <AnimatedCounter target={10} suffix="+" />
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                Live Products & Apps
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="border-l-2 border-neutral-700 pl-4 space-y-1"
            >
              <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#D4FF00]">
                <AnimatedCounter target={400} suffix="+" />
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                IoT Smart Endpoints
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="border-l-2 border-neutral-700 pl-4 space-y-1"
            >
              <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white">
                <AnimatedCounter target={99} suffix="%" />
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                Crash-Free Reliability
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4 Pillars of Craft */}
        <div className="pt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOMAIN_CAPABILITIES.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:border-[#D4FF00]/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-[#D4FF00] group-hover:bg-[#D4FF00] group-hover:text-black transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-950 text-neutral-400 border border-neutral-800">
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-lg text-white uppercase tracking-tight group-hover:text-[#D4FF00] transition-colors">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-neutral-400 text-xs leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
