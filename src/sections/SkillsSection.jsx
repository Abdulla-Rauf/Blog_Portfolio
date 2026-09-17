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
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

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

const CATEGORY_ICONS = {
  ALL: <Sparkles className="w-3.5 h-3.5" />,
  MOBILE: <Smartphone className="w-3.5 h-3.5" />,
  'ARCHITECTURE & STATE': <Layers className="w-3.5 h-3.5" />,
  'BACKEND & CLOUD': <Server className="w-3.5 h-3.5" />,
  AI: <Bot className="w-3.5 h-3.5" />,
  IOT: <Cpu className="w-3.5 h-3.5" />,
  PAYMENTS: <CreditCard className="w-3.5 h-3.5" />,
  'TOOLS & DEVOPS': <Wrench className="w-3.5 h-3.5" />,
};

const TECHNOLOGIES = [
  // 1. MOBILE
  {
    name: 'Flutter',
    category: 'MOBILE',
    icon: <Smartphone className="w-5 h-5" />,
    explanation:
      'Google’s multi-platform UI framework for building natively compiled iOS and Android applications from a single codebase.',
    whereUsed:
      'Waqttix LLP (TalentBay & EduSyn ERP), Confio Technologies (Medha & Jaquar IoT), and 10+ published client apps.',
    highlight: 'Core Competency',
  },
  {
    name: 'Dart',
    category: 'MOBILE',
    icon: <Smartphone className="w-5 h-5" />,
    explanation:
      'Type-safe, object-oriented language featuring sound null safety, async/await streams, and Dart isolates for heavy background execution.',
    whereUsed:
      'Primary language used across all 4+ years of professional mobile engineering and IoT packet parsing.',
    highlight: 'Primary Language',
  },
  {
    name: 'Android SDK',
    category: 'MOBILE',
    icon: <Smartphone className="w-5 h-5" />,
    explanation:
      'Core Android APIs, Gradle compilation scripts, background service lifecycle, and native Android hardware integrations.',
    whereUsed:
      'Custom Android background service tuning and device gateway communication at Confio Technologies.',
    highlight: 'Native Android',
  },
  {
    name: 'iOS',
    category: 'MOBILE',
    icon: <Smartphone className="w-5 h-5" />,
    explanation:
      'Apple iOS ecosystem tools, CocoaPods, Swift interop, provisioning profiles, and App Store submission guidelines.',
    whereUsed:
      'Cross-platform deployment and TestFlight beta cycles for TalentBay and Jaquar Automation System.',
    highlight: 'Native iOS',
  },
  {
    name: 'Responsive UI/UX',
    category: 'MOBILE',
    icon: <Smartphone className="w-5 h-5" />,
    explanation:
      'Adaptive layout systems accommodating diverse mobile aspect ratios, tablet form factors, and dynamic accessibility sizes.',
    whereUsed:
      'Multi-role administrative screens in EduSyn School ERP and pixel-perfect conversions at First Logic Meta Lab.',
    highlight: 'Design System',
  },

  // 2. ARCHITECTURE & STATE
  {
    name: 'Clean Architecture',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'Robert C. Martin architectural pattern isolating business logic into Presentation, Domain (UseCases), and Data (Repositories) layers.',
    whereUsed:
      'Waqttix LLP across 2 live products, establishing strict layer separation that maintained 99% crash-free sessions.',
    highlight: 'Architectural Pillar',
  },
  {
    name: 'BLoC',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'Business Logic Component pattern utilizing reactive Dart streams to ensure predictable, unidirectional data flows.',
    whereUsed:
      'Confio Technologies: restructured BLoC event triggers and selective widget rebuilding to reduce UI lag by 35%.',
    highlight: 'State Management',
  },
  {
    name: 'Cubit',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'Streamlined subset of BLoC that emits states via synchronous functions without requiring boilerplate event classes.',
    whereUsed:
      'Local screen and component-level state transitions in TalentBay Recruiter and Candidate apps.',
    highlight: 'State Management',
  },
  {
    name: 'Provider',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'InheritedWidget wrapper offering lightweight dependency injection and decoupled state listening.',
    whereUsed:
      'Used across early commercial client applications and during university student mentoring workshops.',
    highlight: 'Dependency Injection',
  },
  {
    name: 'GetX',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'High-velocity micro-framework combining reactive state controllers, micro-navigation, and dependency injection.',
    whereUsed:
      'Taught to junior engineers during independent tutoring and consulting workshops.',
    highlight: 'Fast Prototyping',
  },
  {
    name: 'Riverpod',
    category: 'ARCHITECTURE & STATE',
    icon: <Layers className="w-5 h-5" />,
    explanation:
      'Compile-safe reactive state-caching framework eliminating BuildContext limitations and enabling global provider overrides.',
    whereUsed:
      'Leveraged for modern reactive state isolation, unit testing mocks, and modular caching.',
    highlight: 'Compile-Safe',
  },

  // 3. BACKEND & CLOUD
  {
    name: 'Node.js',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Asynchronous, event-driven JavaScript server runtime designed for building fast, non-blocking networked backends.',
    whereUsed:
      'Backend API microservices mediating Gemini AI requests and handling Razorpay webhooks for TalentBay.',
    highlight: 'Backend Engine',
  },
  {
    name: 'Express.js',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Fast, unopinionated minimalist web framework for Node.js powering REST APIs, routing, and middleware pipelines.',
    whereUsed:
      'Building authentication middleware, role validation, and candidate ingestion endpoints.',
    highlight: 'REST Framework',
  },
  {
    name: 'MongoDB',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Document-based NoSQL database with flexible JSON schemas, fast indexing, and horizontal scalability.',
    whereUsed:
      'Storing structured candidate profiles, job postings, and analytics logs in cloud microservices.',
    highlight: 'NoSQL Database',
  },
  {
    name: 'Firebase',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Google cloud development platform offering unified Auth, database, storage, serverless functions, and push notifications.',
    whereUsed:
      'Core cloud foundation across TalentBay, EduSyn School ERP, and client mobile backends.',
    highlight: 'Cloud Suite',
  },
  {
    name: 'Firestore',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Real-time document database with automatic cloud-to-device listeners, offline synchronization, and ACID transactions.',
    whereUsed:
      'Real-time messaging between recruiters and candidates, plus live student attendance rosters in EduSyn.',
    highlight: 'Real-Time Sync',
  },
  {
    name: 'Firebase Auth',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Secure authentication platform supporting email/password, OAuth providers, multi-factor auth, and JWT verification.',
    whereUsed:
      'Role-based access control protecting 4 distinct roles (admin, teacher, parent, student) in EduSyn ERP.',
    highlight: 'Identity & Access',
  },
  {
    name: 'Cloud Functions',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Serverless compute executing backend code in response to database changes, HTTPS webhooks, and schedule triggers.',
    whereUsed:
      'Automating PDF report card generation, Razorpay/Stripe webhook verification, and push alerts.',
    highlight: 'Serverless',
  },
  {
    name: 'Firebase Storage',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Scalable cloud object storage designed for secure upload and retrieval of user-generated content and files.',
    whereUsed:
      'Secure storage of student identity records, school report cards, and candidate PDF resumes.',
    highlight: 'Object Storage',
  },
  {
    name: 'FCM',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Firebase Cloud Messaging for cross-platform push notifications delivering real-time alerts to Android and iOS devices.',
    whereUsed:
      'Delivering live bus departure alerts to parents in EduSyn and instant application updates in TalentBay.',
    highlight: 'Push Messaging',
  },
  {
    name: 'GCP',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Google Cloud Platform cloud infrastructure providing scalable computing, cloud Pub/Sub, and managed AI APIs.',
    whereUsed:
      'Cloud sync engine for Medha IoT home automation and hosting backend services for Gemini AI integration.',
    highlight: 'Cloud Infrastructure',
  },
  {
    name: 'REST API',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Stateless HTTP architecture communicating via structured JSON payloads, status codes, and auth headers.',
    whereUsed:
      'Engineered and consumed across every production mobile product, integrating third-party and custom backends.',
    highlight: 'API Standard',
  },
  {
    name: 'WebSocket',
    category: 'BACKEND & CLOUD',
    icon: <Server className="w-5 h-5" />,
    explanation:
      'Persistent full-duplex TCP communication channels for instantaneous sub-second streaming data exchanges.',
    whereUsed:
      'Live geolocation streams for GPS bus tracking on Google Maps and high-frequency in-app chat.',
    highlight: 'Live Streaming',
  },

  // 4. AI
  {
    name: 'Gemini AI',
    category: 'AI',
    icon: <Bot className="w-5 h-5" />,
    explanation:
      'Google’s state-of-the-art multimodal generative AI model for natural language processing, analysis, and reasoning.',
    whereUsed:
      'TalentBay AI recruitment: semantic candidate-job matching, profile evaluation, and ~40% recruiter speedup.',
    highlight: 'Multimodal AI',
  },
  {
    name: 'Google AI Studio',
    category: 'AI',
    icon: <Bot className="w-5 h-5" />,
    explanation:
      'Fast prototyping platform for prompt design, tuning system instructions, and enforcing deterministic JSON schemas.',
    whereUsed:
      'Benchmarking recruitment prompts and architecting structured schema outputs for candidate evaluation.',
    highlight: 'Prompt Engineering',
  },
  {
    name: 'OpenAI SDK',
    category: 'AI',
    icon: <Bot className="w-5 h-5" />,
    explanation:
      'Client libraries for accessing OpenAI GPT language models, tokenization tools, and vector embeddings.',
    whereUsed:
      'Evaluated for text summarization benchmarks and experimental semantic search pipelines.',
    highlight: 'LLM Orchestration',
  },

  // 5. IOT
  {
    name: 'MQTT',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Lightweight publish/subscribe network protocol engineered for constrained edge hardware and battery-powered sensors.',
    whereUsed:
      'Confio Technologies: architected communication engine coordinating 400+ smart endpoints in Medha & Jaquar IoT.',
    highlight: 'IoT Core Protocol',
  },
  {
    name: 'AMQTT',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Asynchronous MQTT client implementation enabling non-blocking high-throughput telemetry streams in client apps.',
    whereUsed:
      'Real-time switch status subscription and immediate sub-20ms command execution in Flutter smart-home apps.',
    highlight: 'Async Protocol',
  },
  {
    name: 'Zigbee',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Low-power, low data-rate IEEE 802.15.4 wireless mesh protocol tailored for home automation peripherals.',
    whereUsed:
      'Coordinated battery-powered wireless switches, door sensors, and motion detectors through gateway bridges.',
    highlight: 'Wireless Mesh',
  },
  {
    name: 'Z-Wave',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Sub-GHz mesh radio frequency protocol offering reliable, interference-free smart home communication.',
    whereUsed:
      'Connected smart wall plugs, lighting dimmers, and appliance controllers within Jaquar Automation System.',
    highlight: 'Sub-GHz Mesh',
  },
  {
    name: 'RS485',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Industrial differential serial bus standard capable of multi-drop communication across long-distance wiring.',
    whereUsed:
      'Interfacing central automation controllers and industrial lighting dimmers in luxury residential installations.',
    highlight: 'Industrial Serial',
  },
  {
    name: 'RS232',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Standard point-to-point serial communication interface commonly found on controller mainboards and legacy equipment.',
    whereUsed:
      'Connected-device firmware flashing, controller diagnostic testing, and hardware bench debugging.',
    highlight: 'Diagnostic Serial',
  },
  {
    name: 'TCP/IP',
    category: 'IOT',
    icon: <Cpu className="w-5 h-5" />,
    explanation:
      'Foundational Internet protocol suite enabling direct raw socket streaming over local Wi-Fi and Ethernet networks.',
    whereUsed:
      'Local network discovery and offline gateway communication in Medha IoT, ensuring functionality during internet outages.',
    highlight: 'Socket Networking',
  },

  // 6. PAYMENTS
  {
    name: 'Razorpay',
    category: 'PAYMENTS',
    icon: <CreditCard className="w-5 h-5" />,
    explanation:
      'Comprehensive payments platform supporting UPI, cards, netbanking, webhooks, and automated recurring billing.',
    whereUsed:
      'TalentBay: implemented corporate subscription tiers, payment verification webhooks, and invoice generation.',
    highlight: 'Recurring Billing',
  },
  {
    name: 'Stripe',
    category: 'PAYMENTS',
    icon: <CreditCard className="w-5 h-5" />,
    explanation:
      'Global financial infrastructure platform handling recurring subscription billing, card vaults, and webhooks.',
    whereUsed:
      'EduSyn School ERP: automated recurring school tuition processing and premium subscription tier management.',
    highlight: 'Global Payments',
  },

  // 7. TOOLS & DEVOPS
  {
    name: 'Git',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Distributed version control system for tracking source code changes, merging branches, and managing releases.',
    whereUsed:
      'Waqttix LLP: established Git branching strategies (GitFlow) and managed code review standards across products.',
    highlight: 'Version Control',
  },
  {
    name: 'GitHub',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Cloud repository platform featuring pull requests, automated GitHub Actions, code security scans, and team collaboration.',
    whereUsed:
      'Team peer code reviews, release tag management, and public open-source project maintenance.',
    highlight: 'Code Collaboration',
  },
  {
    name: 'CI/CD',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Continuous Integration and Continuous Deployment pipelines automating build verification, testing, and store releases.',
    whereUsed:
      'Confio Technologies & Waqttix LLP: automated test runs and direct app bundle deployment to Play Store and App Store.',
    highlight: 'Automation Pipeline',
  },
  {
    name: 'Unit Testing',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Automated testing of isolated functions, BLoC state transitions, and repository contracts using Mockito and test packages.',
    whereUsed:
      'First Logic Meta Lab: refactored legacy codebase, improving test suite reliability and boosting code coverage by 20%.',
    highlight: 'Code Quality',
  },
  {
    name: 'Widget Testing',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Testing UI component rendering, state reactivity, and simulated user interactions in a headless test environment.',
    whereUsed:
      'Validating role-based navigation and form validation across EduSyn School ERP and TalentBay.',
    highlight: 'UI Verification',
  },
  {
    name: 'Flutter Web',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Compiling Flutter code to browser-compatible standards utilizing modern HTML5, CanvasKit, and WebAssembly rendering.',
    whereUsed:
      'Internal administrative web companions and responsive portfolio demonstrations.',
    highlight: 'Web Deployment',
  },
  {
    name: 'Play Store',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Google Play Console deployment management: internal testing tracks, closed alpha/beta tracks, and production rollouts.',
    whereUsed:
      'Successfully published and maintained TalentBay, Medha by Confio, and over 10+ commercial client apps.',
    highlight: 'Store Deployment',
  },
  {
    name: 'App Store',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Apple App Store Connect administration, TestFlight distributions, signing certificates, and App Store review compliance.',
    whereUsed:
      'Published TalentBay Recruiter & Candidate apps and Jaquar Automation System following strict iOS guidelines.',
    highlight: 'Store Deployment',
  },
  {
    name: 'Jira',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Issue and sprint tracking software for managing Agile Scrum sprints, backlog grooming, and developer velocity.',
    whereUsed:
      'Waqttix LLP: led sprint planning sessions, ticket estimations, and bug tracking as Software Developer & Team Lead.',
    highlight: 'Agile Management',
  },
  {
    name: 'Figma',
    category: 'TOOLS & DEVOPS',
    icon: <Wrench className="w-5 h-5" />,
    explanation:
      'Collaborative UI/UX design tool for inspecting design tokens, vector assets, spacing guides, and typography specs.',
    whereUsed:
      'First Logic Meta Lab: converted Figma wireframes into pixel-perfect, responsive Flutter mobile interfaces.',
    highlight: 'UI/UX Specs',
  },
];

export const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  // Currently inspected technology (defaults to Flutter)
  const [inspectedTech, setInspectedTech] = useState(TECHNOLOGIES[0]);

  const filteredTechnologies =
    selectedCategory === 'ALL'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.category === selectedCategory);

  return (
    <section
      id="stack"
      className="py-28 sm:py-36 bg-obsidian-950 border-b border-white/10 relative overflow-hidden"
    >
      <span id="skills" className="sr-only" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 04 / TECHNOLOGY ECOSYSTEM
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Production Toolchain & Verified Experience
          </span>
        </div>

        {/* Section Heading: Exact requested "THE STACK." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[76px] uppercase tracking-tight text-white leading-none max-w-4xl">
              THE STACK.
            </h2>
            <p className="mt-4 text-neutral-300 text-sm sm:text-base max-w-2xl font-sans">
              An interactive technology ecosystem. Hover over any technology card to view architectural context and verified production usage.
            </p>
          </div>

          <div className="font-mono text-xs text-offwhite-400 border border-white/15 px-3 py-2 bg-surface self-start lg:self-end">
            <span className="text-volt font-bold">{filteredTechnologies.length}</span> TECHNOLOGIES IN VIEW
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none border-b border-white/10 mb-12">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border select-none ${
                  isSelected
                    ? 'bg-volt text-black border-volt font-black shadow-[0_0_20px_rgba(212,255,0,0.2)]'
                    : 'bg-surface text-offwhite-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {CATEGORY_ICONS[cat]}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Interactive Ecosystem Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Center: Interactive Technology Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {filteredTechnologies.map((tech) => {
              const isActive = inspectedTech.name === tech.name;

              return (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  onMouseEnter={() => setInspectedTech(tech)}
                  onClick={() => setInspectedTech(tech)}
                  className={`editorial-card p-4 flex flex-col justify-between h-[120px] cursor-pointer transition-all duration-300 relative select-none ${
                    isActive
                      ? 'border-volt bg-surface-card shadow-[0_0_25px_rgba(212,255,0,0.12)] -translate-y-1'
                      : 'border-white/10 hover:border-white/30 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-offwhite-400 uppercase tracking-widest line-clamp-1">
                      {tech.category}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-volt shadow-[0_0_8px_#D4FF00]' : 'bg-white/20'
                      }`}
                    />
                  </div>

                  <div>
                    <div
                      className={`font-display font-black text-sm sm:text-base uppercase tracking-tight transition-colors ${
                        isActive ? 'text-volt' : 'text-white'
                      }`}
                    >
                      {tech.name}
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 mt-0.5 truncate">
                      {tech.highlight}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Real-Time Technology Inspector Card */}
          <div className="lg:col-span-5 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={inspectedTech.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="editorial-card p-8 sm:p-10 border-volt/30 bg-surface-card space-y-6 shadow-2xl relative"
              >
                {/* Active Tech Category & Badge */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-2 bg-volt/10 border border-volt/30 text-volt">
                      {inspectedTech.icon}
                    </span>
                    <span className="font-mono text-xs text-volt uppercase tracking-widest font-bold">
                      {inspectedTech.category}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 bg-white/10 border border-white/20 font-mono text-[10px] text-white uppercase tracking-wider">
                    {inspectedTech.highlight}
                  </span>
                </div>

                {/* Technology Name */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-offwhite-400 mb-1">
                    Inspected Technology
                  </div>
                  <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
                    {inspectedTech.name}
                  </h3>
                </div>

                {/* Short Technical Explanation */}
                <div className="space-y-1.5 p-4 bg-obsidian-950 border border-white/10">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-offwhite-400 font-bold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-volt" />
                    <span>Technical Architecture</span>
                  </div>
                  <p className="text-offwhite-200 text-xs sm:text-sm leading-relaxed font-sans">
                    {inspectedTech.explanation}
                  </p>
                </div>

                {/* Where Abdulla Used It */}
                <div className="space-y-2 pt-2">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-volt font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-volt" />
                    <span>Where Abdulla Used It in Production:</span>
                  </div>
                  <div className="p-4 bg-surface border border-white/10 text-xs sm:text-sm text-white font-sans leading-relaxed border-l-2 border-l-volt">
                    {inspectedTech.whereUsed}
                  </div>
                </div>

                {/* Bottom Verification Seal */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Enterprise Deployment</span>
                  </span>
                  <span className="text-offwhite-400">No Fake Percentages</span>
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
