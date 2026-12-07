import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Layers,
  Server,
  Cpu,
  Bot,
  CreditCard,
  Wrench,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
} from 'lucide-react';

/* Signature 5-Color "S T A C K" Band (Matches "T A P E R" in Reference Image) */
const STACK_COLUMNS = [
  {
    letter: 'S',
    title: 'SYSTEMS & IOT',
    category: 'IOT',
    bg: 'bg-[#F27BA5] text-[#1D1D1B]',
    desc: 'MQTT 5.0, Zigbee 3.0, Z-Wave, RS485 & local mesh autonomy across 400+ endpoints.',
    art: (
      <svg viewBox="0 0 80 60" className="w-20 h-14">
        <rect x="14" y="30" width="38" height="16" rx="4" fill="#2E9E5B" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="40" y="12" width="12" height="22" rx="2" fill="#2E9E5B" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="43" y="3" width="6" height="10" fill="#EAE3D5" stroke="#1D1D1B" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    letter: 'T',
    title: 'TOOLS & MOBILE',
    category: 'MOBILE',
    bg: 'bg-[#F6B81D] text-[#1D1D1B]',
    desc: 'Flutter, Dart 3, Android SDK, iOS, Play Store & App Store CI/CD pipelines.',
    art: (
      <svg viewBox="0 0 80 60" className="w-20 h-14">
        <rect x="14" y="22" width="52" height="30" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="20" y="10" width="40" height="16" fill="#2E9E5B" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="24" y="14" width="32" height="12" fill="#1885D8" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="30" y="35" width="20" height="5" fill="#1D1D1B" />
      </svg>
    ),
  },
  {
    letter: 'A',
    title: 'ARCHITECTURE',
    category: 'ARCHITECTURE & STATE',
    bg: 'bg-[#EE4B22] text-[#1D1D1B]',
    desc: 'Clean Architecture (Domain, Data, UI), BLoC, Cubit, Riverpod & 99% crash-free apps.',
    art: (
      <svg viewBox="0 0 80 60" className="w-20 h-14">
        <rect x="16" y="22" width="48" height="30" fill="#1D1D1B" />
        <polygon points="14,16 62,8 64,18 16,26" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
        <line x1="26" y1="14" x2="28" y2="24" stroke="#1D1D1B" strokeWidth="3" />
        <line x1="44" y1="11" x2="46" y2="21" stroke="#1D1D1B" strokeWidth="3" />
      </svg>
    ),
  },
  {
    letter: 'C',
    title: 'CLOUD & AI',
    category: 'AI',
    bg: 'bg-[#1885D8] text-[#1D1D1B]',
    desc: 'Google Gemini AI, Node.js, Express, MongoDB Atlas, Firebase, Firestore & GCP.',
    art: (
      <svg viewBox="0 0 80 60" className="w-20 h-14">
        <rect x="33" y="6" width="14" height="12" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
        <polygon points="33,18 47,18 62,52 18,52" fill="#FFFFFF" stroke="#1D1D1B" strokeWidth="1.5" />
        <polygon points="24,38 56,38 61,51 19,51" fill="#2E9E5B" />
        <circle cx="35" cy="44" r="2.5" fill="#F6B81D" />
        <circle cx="46" cy="46" r="2" fill="#F6B81D" />
      </svg>
    ),
  },
  {
    letter: 'K',
    title: 'KNOWLEDGE',
    category: 'ALL',
    bg: 'bg-[#DDD6C7] text-[#1D1D1B]',
    desc: 'Razorpay, Stripe, Unit/Widget Testing, Jira Agile & mentoring 20+ engineers.',
    art: (
      <svg viewBox="0 0 80 60" className="w-20 h-14">
        <rect x="16" y="34" width="48" height="12" fill="#1885D8" stroke="#1D1D1B" strokeWidth="1.5" />
        <rect x="18" y="22" width="46" height="12" fill="#EE4B22" stroke="#1D1D1B" strokeWidth="1.5" />
        <polygon points="14,16 62,10 66,22 18,26" fill="#F6B81D" stroke="#1D1D1B" strokeWidth="1.5" />
        <circle cx="40" cy="17" r="3" fill="#EE4B22" />
      </svg>
    ),
  },
];

const CATEGORIES = [
  'ALL',
  'MOBILE',
  'ARCHITECTURE & STATE',
  'BACKEND & CLOUD',
  'AI',
  'IOT',
  'PAYMENTS',
  'TOOLS & DEVOPS',
];

const TECHNOLOGIES = [
  { name: 'Flutter', category: 'MOBILE', icon: <Smartphone className="w-4 h-4" />, explanation: 'Google’s multi-platform UI framework for natively compiled iOS & Android apps.', whereUsed: 'Waqttix LLP (TalentBay & EduSyn ERP), Confio Technologies (Medha & Jaquar IoT), 10+ client apps.', highlight: 'Core Competency' },
  { name: 'Dart', category: 'MOBILE', icon: <Smartphone className="w-4 h-4" />, explanation: 'Type-safe language featuring sound null safety, async streams, and isolates.', whereUsed: 'Primary language across 4+ years of mobile engineering and IoT packet parsing.', highlight: 'Primary Language' },
  { name: 'Clean Architecture', category: 'ARCHITECTURE & STATE', icon: <Layers className="w-4 h-4" />, explanation: 'Strict isolation into Presentation, Domain (UseCases), and Data (Repositories) layers.', whereUsed: 'Waqttix LLP across 2 live products maintaining 99% crash-free sessions.', highlight: '99% Crash-Free' },
  { name: 'BLoC', category: 'ARCHITECTURE & STATE', icon: <Layers className="w-4 h-4" />, explanation: 'Reactive Dart streams pattern for predictable unidirectional state.', whereUsed: 'Confio Technologies: reduced UI lag by 35% through selective rebuilds.', highlight: '-35% UI Lag' },
  { name: 'Cubit', category: 'ARCHITECTURE & STATE', icon: <Layers className="w-4 h-4" />, explanation: 'Streamlined BLoC subset emitting states via synchronous functions.', whereUsed: 'TalentBay Recruiter and Candidate screen state management.', highlight: 'State' },
  { name: 'Riverpod', category: 'ARCHITECTURE & STATE', icon: <Layers className="w-4 h-4" />, explanation: 'Compile-safe reactive state caching eliminating BuildContext constraints.', whereUsed: 'Modular caching and unit-testable provider overrides.', highlight: 'Compile-Safe' },
  { name: 'MQTT', category: 'IOT', icon: <Cpu className="w-4 h-4" />, explanation: 'Lightweight publish/subscribe protocol for constrained IoT hardware.', whereUsed: 'Confio Technologies: coordinating 400+ smart endpoints in Medha & Jaquar IoT.', highlight: '400+ Endpoints' },
  { name: 'Zigbee', category: 'IOT', icon: <Cpu className="w-4 h-4" />, explanation: 'Low-power IEEE 802.15.4 wireless mesh protocol for smart home sensors.', whereUsed: 'Battery-operated switches, door sensors & scene triggers.', highlight: 'Wireless Mesh' },
  { name: 'Z-Wave', category: 'IOT', icon: <Cpu className="w-4 h-4" />, explanation: 'Sub-GHz interference-free radio mesh for smart locks and dimmers.', whereUsed: 'Jaquar Automation System perimeter locks & dimmers.', highlight: 'Sub-GHz' },
  { name: 'RS485', category: 'IOT', icon: <Cpu className="w-4 h-4" />, explanation: 'Industrial differential serial bus for long-distance automation controllers.', whereUsed: 'Commercial HVAC, relay panels, and multi-channel lighting dimmers.', highlight: 'Serial Bus' },
  { name: 'Gemini AI', category: 'AI', icon: <Bot className="w-4 h-4" />, explanation: 'Google’s multimodal generative AI for semantic matching & summarization.', whereUsed: 'TalentBay AI recruitment: ~40% faster candidate evaluation.', highlight: '~40% Faster' },
  { name: 'Node.js', category: 'BACKEND & CLOUD', icon: <Server className="w-4 h-4" />, explanation: 'Event-driven JavaScript runtime for non-blocking backend microservices.', whereUsed: 'Mediating Gemini AI requests and Razorpay webhooks for TalentBay.', highlight: 'Backend' },
  { name: 'MongoDB', category: 'BACKEND & CLOUD', icon: <Server className="w-4 h-4" />, explanation: 'Document NoSQL database with flexible schemas and fast indexing.', whereUsed: 'Storing candidate profiles, job postings, and analytics.', highlight: 'NoSQL' },
  { name: 'Firebase', category: 'BACKEND & CLOUD', icon: <Server className="w-4 h-4" />, explanation: 'Auth, Firestore, Cloud Functions, Storage & FCM push suite.', whereUsed: 'Real-time chat in TalentBay and 4-role sync in EduSyn ERP.', highlight: 'Cloud Suite' },
  { name: 'GCP', category: 'BACKEND & CLOUD', icon: <Server className="w-4 h-4" />, explanation: 'Google Cloud compute, Pub/Sub & managed AI APIs.', whereUsed: 'Medha IoT cloud fallback and Gemini backend services.', highlight: 'Infra' },
  { name: 'Razorpay', category: 'PAYMENTS', icon: <CreditCard className="w-4 h-4" />, explanation: 'UPI, cards, webhooks & automated recurring billing.', whereUsed: 'TalentBay corporate subscription plans.', highlight: 'Subscriptions' },
  { name: 'Stripe', category: 'PAYMENTS', icon: <CreditCard className="w-4 h-4" />, explanation: 'Global recurring subscription billing and card vaults.', whereUsed: 'EduSyn School ERP tuition and premium tier billing.', highlight: 'Global Billing' },
  { name: 'CI/CD', category: 'TOOLS & DEVOPS', icon: <Wrench className="w-4 h-4" />, explanation: 'Automated build checks, unit tests, and Play/App Store releases.', whereUsed: 'Published TalentBay, Medha, and 10+ client apps.', highlight: '10+ Apps' },
];

export const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [inspectedTech, setInspectedTech] = useState(TECHNOLOGIES[0]);
  const [checklist, setChecklist] = useState([
    { label: '400+ IOT ENDPOINTS', done: true },
    { label: 'GEMINI AI MATCHING', done: true },
    { label: 'PLAY & APP STORE', done: true },
    { label: 'NEXT BIG LAUNCH', done: false },
  ]);

  const filteredTechnologies =
    selectedCategory === 'ALL'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === selectedCategory);

  const toggleCheck = (idx) => {
    setChecklist((prev) => prev.map((c, i) => (i === idx ? { ...c, done: !c.done } : c)));
  };

  return (
    <section id="stack" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20">
      <span id="skills" className="sr-only" />

      {/* 1. SIGNATURE 5-COLOR "S T A C K" BAND (Matches "T A P E R" in Reference Image) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-[#1D1D1B]/20">
        {STACK_COLUMNS.map((col, idx) => (
          <motion.div
            key={col.letter}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            onClick={() => {
              setSelectedCategory(col.category);
              document.getElementById('stack-matrix')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`${col.bg} p-6 sm:p-7 flex flex-col justify-between min-h-[340px] border-b lg:border-b-0 sm:border-r last:border-r-0 border-[#1D1D1B]/15 cursor-pointer group hover:brightness-95 transition-all`}
          >
            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-5xl leading-none group-hover:scale-110 origin-bottom-left transition-transform inline-block">
                  {col.letter}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                  {col.title}
                </span>
              </div>
              <p className="font-mono text-[11px] leading-relaxed opacity-90">{col.desc}</p>
            </div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.4 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              className="my-6 flex justify-center group-hover:scale-110 group-hover:rotate-[-3deg] transition-transform"
            >
              {col.art}
            </motion.div>

            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span>EXPLORE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. TAPED STICKY NOTE + MANIFESTO STRIP (Matches Reference Image) */}
      <div className="px-5 sm:px-10 py-12 border-b border-[#1D1D1B]/20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, rotate: -4, y: 12 }}
          whileInView={{ opacity: 1, rotate: -1.5, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-5 flex justify-center md:justify-start"
        >
          <div className="notebook-tape bg-[#EAE3D5] border border-[#1D1D1B]/25 p-5 w-full max-w-[260px] shadow-sm space-y-2.5">
            {checklist.map((item, idx) => (
              <motion.button
                key={idx}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleCheck(idx)}
                className="w-full flex items-center gap-2.5 text-left font-mono text-[11px] font-bold text-[#1D1D1B] cursor-pointer group"
              >
                <span
                  className={`w-3.5 h-3.5 border border-[#1D1D1B] flex items-center justify-center text-[9px] transition-colors ${
                    item.done ? 'bg-[#F6B81D]' : 'bg-white group-hover:bg-[#F3EFE6]'
                  }`}
                >
                  {item.done ? '✓' : ''}
                </span>
                <span className={item.done ? 'line-through opacity-70' : ''}>{item.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="md:col-span-7 flex items-start gap-6">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="font-display text-5xl text-[#F27BA5] leading-none select-none inline-block"
          >
            *
          </motion.span>
          <div className="space-y-3 max-w-lg">
            <p className="font-mono text-xs text-[#4A4944] leading-relaxed">
              This isn&apos;t just a static resume. It&apos;s an open engineering notebook collecting production Flutter architecture, live IoT hardware labs, Gemini AI experiments, and playable tech games.
            </p>
            <a
              href="#games"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#1D1D1B] hover:text-[#EE4B22] transition-colors group"
            >
              <span>PLAY THE TECH ARCADE</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE TECH MATRIX & SPEC INSPECTOR */}
      <div id="stack-matrix" className="px-5 sm:px-10 py-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase border cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#1D1D1B] text-[#F3EFE6] border-[#1D1D1B]'
                    : 'bg-white text-[#1D1D1B] border-[#1D1D1B]/25 hover:bg-[#F6B81D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-[#6E6A61]">
            <strong>{filteredTechnologies.length}</strong> modules
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredTechnologies.map((tech) => {
              const isActive = inspectedTech.name === tech.name;
              return (
                <button
                  key={tech.name}
                  type="button"
                  onMouseEnter={() => setInspectedTech(tech)}
                  onClick={() => setInspectedTech(tech)}
                  className={`p-3.5 border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F6B81D] border-[#1D1D1B]'
                      : 'bg-white border-[#1D1D1B]/20 hover:border-[#1D1D1B]'
                  }`}
                >
                  <div className="font-mono text-[9px] text-[#6E6A61] uppercase truncate">
                    {tech.category}
                  </div>
                  <div className="font-bold text-sm text-[#1D1D1B] mt-1">{tech.name}</div>
                  <div className="font-mono text-[10px] text-[#1D1D1B]/75 mt-0.5 truncate">
                    {tech.highlight}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={inspectedTech.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="bg-white border border-[#1D1D1B] p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#1D1D1B]/15 pb-3 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase text-[#1885D8]">
                    {inspectedTech.icon} {inspectedTech.category}
                  </span>
                  <span className="px-2 py-0.5 bg-[#F6B81D] font-bold">{inspectedTech.highlight}</span>
                </div>

                <h3 className="font-bold text-2xl text-[#1D1D1B]">{inspectedTech.name}</h3>

                <div className="space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#EE4B22] flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Architecture
                  </div>
                  <p className="text-xs text-[#4A4944] leading-relaxed">{inspectedTech.explanation}</p>
                </div>

                <div className="p-3.5 bg-[#F3EFE6] border border-[#1D1D1B]/20 space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#2E9E5B] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Production Usage
                  </div>
                  <p className="font-mono text-xs text-[#1D1D1B] leading-relaxed">{inspectedTech.whereUsed}</p>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6A61]">
                  <span className="flex items-center gap-1 font-bold text-[#1D1D1B]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2E9E5B]" /> Verified Deployment
                  </span>
                  <span>No Fake %</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
