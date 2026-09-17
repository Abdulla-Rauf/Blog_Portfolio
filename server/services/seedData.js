export const seedProjects = [
  {
    title: "Medha by Confio / Jaquar Automation System",
    subtitle: "Enterprise Smart Home Ecosystem across 400+ Endpoints",
    slug: "medha-jaquar-iot-automation",
    category: "IoT & Smart Systems",
    clientOrCompany: "Confio Technologies",
    role: "Flutter Developer (Lead Role)",
    period: "Nov 2024 – Nov 2025",
    description:
      "Architected and built enterprise IoT home automation apps in Flutter controlling sensors, switches, dimmers, and RGB lighting with high-concurrency local/cloud sync.",
    overview:
      "Medha and Jaquar Automation System is an industrial-grade smart home control platform built for premium residences and hospitality installations. It seamlessly coordinates 120+ multi-protocol physical devices and over 400 smart endpoints with zero perceptional delay, supporting local offline network control and remote GCP cloud synchronization.",
    metrics: [
      { label: "Smart Endpoints", value: "400+", detail: "Switches, dimmers, RGB lighting, sensors" },
      { label: "Scene Capacity", value: "1,024", detail: "Complex scheduled & conditional scenes" },
      { label: "Physical Devices", value: "120+", detail: "Connected gateways, controllers & dimmers" },
      { label: "UI Lag Reduction", value: "35%", detail: "Optimized BLoC tree & lazy widget rendering" },
    ],
    techStack: ["Flutter", "Dart", "BLoC/Cubit", "GCP", "CI/CD", "Play Store", "App Store"],
    protocols: ["MQTT", "AMQTT", "Zigbee", "Z-Wave", "RS485", "TCP/IP"],
    architecturePoints: [
      "Multi-protocol hardware abstraction layer allowing unified control over Zigbee, Z-Wave, and RS485 peripherals.",
      "Dual-channel sync engine: local TCP/IP & MQTT for sub-20ms in-home latency with automatic GCP cloud fallback.",
      "Fine-grained BLoC state management minimizing widget rebuilds during continuous telemetry and energy streaming.",
      "Automated CI/CD deployment pipeline targeting Google Play Store and Apple App Store.",
    ],
    challenges: [
      {
        problem: "Handling high-frequency telemetry data without causing Flutter UI frame drops.",
        solution: "Decoupled MQTT event dispatching into dedicated Dart isolates and throttled state emissions with selective Cubit listeners.",
        impact: "Achieved consistent 60fps rendering and cut UI latency by 35% across mid-range Android & iOS devices.",
      },
      {
        problem: "Ensuring 100% reliable device state synchronization during intermittent home internet outages.",
        solution: "Architected a dual-transport router prioritizing local mesh/MQTT network packets with local SQLite offline caching.",
        impact: "Zero downtime for homeowners even when disconnected from internet access.",
      },
    ],
    links: {
      playStore: "https://play.google.com/store/apps",
      appStore: "https://apps.apple.com/app",
      github: "https://github.com/Rauf77",
      liveUrl: "https://confio.in",
    },
    featured: true,
    order: 1,
    badge: "Enterprise IoT System",
  },
  {
    title: "TalentBay Recruiter & Candidate Apps",
    subtitle: "AI-Powered Cross-Platform Recruitment Ecosystem",
    slug: "talentbay-ai-recruitment",
    category: "AI & Mobile Platform",
    clientOrCompany: "Waqttix LLP",
    role: "Software Developer & Team Lead",
    period: "Nov 2025 – Present",
    description:
      "Engineered native-grade dual recruitment applications with Gemini AI candidate matching, real-time messaging, and Razorpay subscription billing.",
    overview:
      "TalentBay connects hiring managers and candidates with intelligent skill-matching, dynamic interview scheduling, and integrated assessments. Powered by Google Gemini AI, the platform evaluates candidate profiles against job specifications, dramatically accelerating the talent sourcing pipeline.",
    metrics: [
      { label: "Recruiter Time Saved", value: "~40%", detail: "Automated candidate-job semantic alignment" },
      { label: "Crash-Free Rate", value: "99%", detail: "Enterprise performance & telemetry monitoring" },
      { label: "Live Platforms", value: "iOS & Android", detail: "Published to Play Store & App Store" },
      { label: "Billing Engine", value: "Razorpay", detail: "Tiered corporate subscription billing" },
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Node.js", "GCP", "Gemini AI", "Razorpay", "BLoC/Cubit", "FCM"],
    protocols: ["REST API", "WebSocket", "Firestore Real-time Sync"],
    architecturePoints: [
      "Clean Architecture implementation separating domain, data, and presentation layers for 2 concurrent mobile apps.",
      "Integration of Google Gemini AI for semantic resume parsing, candidate scoring, and job description enhancement.",
      "Real-time chat infrastructure using Firestore listeners and Cloud Functions for instant recruiter-candidate dialogues.",
      "Razorpay payment gateway integration with secure webhook verification and subscription tier management.",
    ],
    challenges: [
      {
        problem: "Recruiters spending hours manually filtering through hundreds of unstructured resumes.",
        solution: "Integrated Gemini AI through GCP microservices to extract key competencies and compute candidate-job match percentages.",
        impact: "Reduced candidate screening time by approximately 40% with high recruiter satisfaction.",
      },
      {
        problem: "Maintaining state consistency between Recruiter and Candidate apps in real time.",
        solution: "Implemented event-driven Firestore synchronization backed by optimistic UI updates and offline persistence.",
        impact: "Achieved instantaneous chat and application status updates with 99% crash-free sessions.",
      },
    ],
    links: {
      playStore: "https://play.google.com/store/apps",
      appStore: "https://apps.apple.com/app",
      github: "https://github.com/Rauf77",
      liveUrl: "https://talentbay.io",
    },
    featured: true,
    order: 2,
    badge: "AI-Driven Mobile Platform",
  },
  {
    title: "EduSyn School ERP Platform",
    subtitle: "Enterprise Multi-Role School Management System",
    slug: "edusyn-school-erp",
    category: "Enterprise Mobile ERP",
    clientOrCompany: "Waqttix LLP",
    role: "Software Developer & Team Lead",
    period: "Nov 2025 – Present",
    description:
      "Full-featured educational ERP with live GPS bus tracking, biometric attendance, instant grade cards, and Stripe subscription billing supporting 4 distinct user roles.",
    overview:
      "EduSyn streamlines administration for educational institutions. It delivers a tailored, secure portal experience for Administrators, Teachers, Parents, and Students, complete with live turn-by-turn school bus geolocation, attendance alerts, automated academic reports, and fee collection.",
    metrics: [
      { label: "User Roles", value: "4 Distinct", detail: "Admin, Teacher, Parent, Student permissions" },
      { label: "Live Tracking", value: "Real-time GPS", detail: "Turn-by-turn bus updates via Google Maps SDK" },
      { label: "Payments", value: "Stripe", detail: "Automated recurring school fee processing" },
      { label: "Notifications", value: "FCM Push", detail: "Zero-latency parent alerts for bus arrival & attendance" },
    ],
    techStack: ["Flutter", "Dart", "Firebase", "GCP", "Stripe", "Google Maps SDK", "FCM", "Clean Architecture"],
    protocols: ["REST API", "WebSocket", "Geolocation Streams"],
    architecturePoints: [
      "Role-based access control (RBAC) dynamically rendering role-specific feature suites from a single unified codebase.",
      "High-accuracy GPS tracking pipeline rendering school bus coordinates on interactive Google Maps with route history.",
      "Stripe payment integration enabling seamless tuition payments, automated receipts, and balance summaries.",
      "Comprehensive Firebase Auth and FCM notification matrix delivering attendance confirmations to parents in seconds.",
    ],
    challenges: [
      {
        problem: "Battery drain and erratic GPS coordinates on mobile transit trackers.",
        solution: "Applied Kalman filtering and adaptive geofencing algorithms to balance location polling frequency with battery preservation.",
        impact: "Delivered smooth bus icon animation on parent apps with minimal device battery consumption.",
      },
    ],
    links: {
      playStore: "https://play.google.com/store/apps",
      appStore: "https://apps.apple.com/app",
      github: "https://github.com/Rauf77",
      liveUrl: "https://edusyn.com",
    },
    featured: true,
    order: 3,
    badge: "Enterprise ERP System",
  },
];

export const seedExperience = [
  {
    company: "Waqttix LLP",
    role: "Software Developer & Team Lead",
    location: "Kerala, India",
    period: "Nov 2025 – Present",
    isCurrent: true,
    order: 1,
    summary:
      "Leading Flutter mobile engineering and Clean Architecture across production mobile platforms, managing agile teams and mentoring developers.",
    bullets: [
      "Led Flutter mobile development and Clean Architecture implementation across 2 live products, mentoring 3+ developers on state management (BLoC/Cubit) and performance optimization.",
      "Built TalentBay Recruiter & Candidate apps (Flutter, Firebase, Node.js, GCP, Gemini AI) — an AI-driven recruitment platform with job posting, AI candidate matching, real-time chat, and Razorpay subscription billing; reduced recruiter matching time by ~40%.",
      "Delivered EduSyn School ERP with live GPS bus tracking, attendance management, report card generation, and Stripe subscriptions, supporting 4 distinct user roles (admin, teacher, parent, student).",
      "Integrated Firebase Authentication, push notifications (FCM), and real-time Firestore sync across both platforms; maintained 99% crash-free sessions via performance monitoring.",
      "Managed Git branching strategy, code reviews, and Agile sprint planning using Jira.",
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "BLoC/Cubit",
      "Firebase",
      "GCP",
      "Gemini AI",
      "Node.js",
      "Razorpay",
      "Stripe",
      "Jira",
      "Git",
    ],
    metrics: [
      { label: "Crash-Free Sessions", value: "99%" },
      { label: "Recruiter Sourcing Time", value: "-40%" },
      { label: "Engineers Mentored", value: "3+" },
      { label: "Live Products Led", value: "2 Major" },
    ],
  },
  {
    company: "Confio Technologies",
    role: "Flutter Developer (Lead Role)",
    location: "Kerala, India",
    period: "Nov 2024 – Nov 2025",
    isCurrent: false,
    order: 2,
    summary:
      "Architected and engineered enterprise IoT smart-home automation systems for Medha and Jaquar Automation System, supporting multiple hardware communication protocols.",
    bullets: [
      "Architected and built enterprise IoT home automation apps (Medha & Jaquar Automation System) in Flutter, supporting MQTT, Zigbee, Z-Wave, and RS485 device protocols.",
      "Scaled the system to 400+ smart endpoints and 120+ devices with real-time energy monitoring, scene automation (up to 1,024 scenes), and local/cloud sync via MQTT and GCP.",
      "Optimised BLoC-driven state management and reduced UI lag by 35% through widget rebuilding analysis and lazy loading.",
      "Led hardware communication debugging and unit testing for connected-device firmware integration; published app updates to Play Store and App Store following CI/CD pipelines.",
    ],
    techStack: [
      "Flutter",
      "Dart",
      "MQTT",
      "AMQTT",
      "Zigbee",
      "Z-Wave",
      "RS485",
      "GCP",
      "BLoC",
      "CI/CD",
      "Play Store",
      "App Store",
    ],
    metrics: [
      { label: "Endpoints Controlled", value: "400+" },
      { label: "Connected Devices", value: "120+" },
      { label: "Scene Capacity", value: "1,024" },
      { label: "UI Lag Reduction", value: "35%" },
    ],
  },
  {
    company: "Self-employed",
    role: "Independent Flutter Tutor & Developer",
    location: "Kerala, India",
    period: "Aug 2022 – Oct 2024",
    isCurrent: false,
    order: 3,
    summary:
      "Delivered client mobile applications and trained emerging software engineers on cross-platform mobile architecture.",
    bullets: [
      "Developed 10+ Flutter applications for college students and small businesses covering UI development, REST API integration, Firebase backend, and Play Store deployment.",
      "Mentored 20+ students on Flutter/Dart fundamentals, BLoC state management, Git workflows, and the end-to-end mobile development lifecycle.",
      "Conducted practical workshops on responsive mobile design, state management patterns, and RESTful API consumption.",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "REST APIs", "BLoC", "Git", "Play Store Deployment"],
    metrics: [
      { label: "Applications Delivered", value: "10+" },
      { label: "Students Mentored", value: "20+" },
    ],
  },
  {
    company: "First Logic Meta Lab",
    role: "Flutter Developer Intern",
    location: "Kerala, India",
    period: "Oct 2021 – Jul 2022",
    isCurrent: false,
    order: 4,
    summary:
      "Implemented responsive mobile interfaces from Figma specifications and boosted codebase reliability.",
    bullets: [
      "Converted Figma designs into pixel-perfect, responsive Flutter UIs for Android and iOS devices.",
      "Integrated Firebase Authentication and Firestore for reactive data synchronization.",
      "Refactored legacy codebase improving code coverage by 20% through structured unit tests and clean component separation.",
    ],
    techStack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Figma", "Unit Testing"],
    metrics: [{ label: "Code Coverage Boost", value: "+20%" }],
  },
];

export const seedSkills = [
  {
    category: "Mobile Engineering",
    iconName: "Smartphone",
    description: "Production cross-platform development with native-grade performance and fluid micro-interactions.",
    order: 1,
    items: [
      { name: "Flutter", level: 98, tag: "Primary", isCore: true },
      { name: "Dart", level: 98, tag: "Primary", isCore: true },
      { name: "Android SDK", level: 88, tag: "Native", isCore: true },
      { name: "iOS / Swift Interop", level: 82, tag: "Native", isCore: false },
      { name: "Responsive UI/UX Design", level: 95, tag: "Design", isCore: true },
      { name: "Flutter Web", level: 86, tag: "Web", isCore: false },
    ],
  },
  {
    category: "Architecture & State Management",
    iconName: "Layers",
    description: "Enterprise Clean Architecture patterns guaranteeing modularity, testability, and deterministic state.",
    order: 2,
    items: [
      { name: "Clean Architecture", level: 96, tag: "Pattern", isCore: true },
      { name: "BLoC & Cubit", level: 98, tag: "State", isCore: true },
      { name: "Riverpod", level: 88, tag: "State", isCore: false },
      { name: "Provider", level: 90, tag: "State", isCore: false },
      { name: "GetX", level: 85, tag: "State", isCore: false },
      { name: "Repository & Service Pattern", level: 94, tag: "Pattern", isCore: true },
    ],
  },
  {
    category: "Backend & Cloud Services",
    iconName: "Server",
    description: "Scalable cloud services, serverless cloud functions, and robust REST/WebSocket backends.",
    order: 3,
    items: [
      { name: "Firebase (Auth, Firestore, Cloud Functions)", level: 95, tag: "Cloud", isCore: true },
      { name: "GCP (Google Cloud Platform)", level: 88, tag: "Cloud", isCore: true },
      { name: "Node.js & Express.js", level: 90, tag: "Backend", isCore: true },
      { name: "MongoDB & Mongoose", level: 88, tag: "Database", isCore: true },
      { name: "REST APIs & WebSockets", level: 94, tag: "APIs", isCore: true },
      { name: "FCM (Push Notifications)", level: 92, tag: "Messaging", isCore: false },
    ],
  },
  {
    category: "IoT & Hardware Protocols",
    iconName: "Cpu",
    description: "Direct device telemetry, mesh network bridging, and low-latency hardware communication.",
    order: 4,
    items: [
      { name: "MQTT & AMQTT", level: 94, tag: "IoT Protocol", isCore: true },
      { name: "Zigbee Integration", level: 90, tag: "Hardware", isCore: true },
      { name: "Z-Wave Systems", level: 88, tag: "Hardware", isCore: true },
      { name: "RS485 & RS232", level: 86, tag: "Industrial", isCore: true },
      { name: "TCP/IP & Socket Streaming", level: 92, tag: "Networking", isCore: true },
      { name: "Firmware Integration & Debugging", level: 85, tag: "Embedded", isCore: false },
    ],
  },
  {
    category: "AI & Intelligent Systems",
    iconName: "Bot",
    description: "Integrating modern LLMs, multimodal models, and semantic matching agents into live mobile workflows.",
    order: 5,
    items: [
      { name: "Google Gemini AI API", level: 94, tag: "LLM", isCore: true },
      { name: "Google AI Studio", level: 92, tag: "Tooling", isCore: true },
      { name: "OpenAI SDK", level: 86, tag: "LLM", isCore: false },
      { name: "AI Semantic Search & Matching", level: 90, tag: "Algorithms", isCore: true },
      { name: "Prompt Engineering & Structured Outputs", level: 92, tag: "AI Ops", isCore: true },
    ],
  },
  {
    category: "DevOps, Payments & Tooling",
    iconName: "Wrench",
    description: "Automated distribution pipelines, test suites, and enterprise billing infrastructure.",
    order: 6,
    items: [
      { name: "Play Store & App Store Deployment", level: 95, tag: "Release", isCore: true },
      { name: "Razorpay & Stripe Integration", level: 92, tag: "Payments", isCore: true },
      { name: "CI/CD Pipelines & GitHub Actions", level: 88, tag: "DevOps", isCore: true },
      { name: "Unit & Widget Testing", level: 90, tag: "QA", isCore: true },
      { name: "Git, GitHub, Agile / Scrum / Jira", level: 94, tag: "Workflow", isCore: true },
      { name: "Figma to Code Translation", level: 96, tag: "Design", isCore: true },
    ],
  },
];

export const seedBlogs = [
  {
    title: "Architecting High-Concurrency IoT Mobile Apps with Flutter & MQTT",
    slug: "flutter-mqtt-iot-architecture",
    excerpt:
      "How to scale an IoT smart-home application to 400+ endpoints and 120+ devices without losing UI frames or draining mobile battery.",
    content: `Building mobile software for connected hardware presents unique architectural constraints: physical devices fire continuous telemetry, connections fluctuate across local Wi-Fi and cell networks, and users demand instantaneous switch responsiveness.

In architecting the Medha and Jaquar Automation System at Confio Technologies, we solved these problems through three core principles:

1. **Hardware Abstraction Layer (HAL):** Isolating Zigbee, Z-Wave, and RS485 protocol payloads behind a unified event stream.
2. **Dual Transport Engine:** Querying local TCP/IP and MQTT first (yielding <20ms latency) while falling back seamlessly to GCP Cloud pub/sub.
3. **Dart Isolate Offloading:** Decoupling JSON payload parsing and MQTT stream buffering into background isolates to keep the Flutter main UI thread rendering smoothly at 60fps.

By refactoring our BLoC event triggers and introducing selective state rebuilding, we reduced UI lag by 35% across hundreds of devices.`,
    category: "IoT Architecture",
    readTime: "6 min read",
    author: "Abdulla Rauf",
    aiKeyTakeaways: [
      "Decouple protocol-specific payloads behind a unified Dart hardware abstraction layer.",
      "Utilize Dart background isolates to parse heavy MQTT streaming packets without dropping UI frames.",
      "Employ dual-path routing (local mesh first, cloud fallback) to ensure zero-downtime offline operation.",
    ],
    tags: ["Flutter", "MQTT", "IoT", "Clean Architecture", "BLoC"],
    featured: true,
  },
  {
    title: "Embedding Gemini AI into Production Mobile Applications",
    slug: "gemini-ai-in-production-mobile",
    excerpt:
      "Real-world lessons from building TalentBay: Integrating Gemini AI for semantic candidate matching and profile scoring.",
    content: `Integrating Generative AI into mobile apps is no longer just about chat interfaces—it's about contextual decision engines. In TalentBay, we leveraged Google's Gemini AI to slash recruiter candidate screening time by ~40%.

Key Architectural Strategies:
- **Serverless Microservice Mediation:** Rather than hitting Gemini directly from the Flutter client, requests route through a Node.js microservice hosted on GCP. This secures API keys and enforces rate limiting.
- **Strict JSON Schema Enforcement:** Using Gemini's structured output mode to receive deterministic scoring models: overall compatibility score, missing core competencies, and interview question prompts.
- **Optimistic UI Caching:** Presenting pre-cached AI summaries with background stream updates to guarantee instant screen loads.`,
    category: "AI Integration",
    readTime: "5 min read",
    author: "Abdulla Rauf",
    aiKeyTakeaways: [
      "Never call AI endpoints directly from client binaries; mediate through secure backend microservices.",
      "Enforce deterministic JSON schemas for reliable automated mobile UI data rendering.",
      "Combine semantic vector embeddings with structured LLM assessments for high-accuracy candidate matching.",
    ],
    tags: ["Gemini AI", "Flutter", "GCP", "Node.js", "Recruitment Tech"],
    featured: true,
  },
  {
    title: "Why Clean Architecture is Essential for Scaling Flutter Teams",
    slug: "clean-architecture-flutter-scaling",
    excerpt:
      "How separating domain, data, and presentation layers maintained 99% crash-free sessions across multiple multi-role enterprise apps.",
    content: `When scaling mobile development from a single engineer to a cross-functional team, code structure becomes the determining factor in product velocity.

In our work on EduSyn School ERP and TalentBay at Waqttix LLP, implementing Robert C. Martin's Clean Architecture enabled us to:
- Interchange local SQLite persistence with Firestore without modifying presentation UI.
- Mock all repository contracts for 100% deterministic unit and widget testing.
- Mentoring 3+ junior engineers by enforcing clear boundaries: UI widgets only emit BLoC events; BLoCs invoke UseCases; UseCases communicate through abstract Repositories.

The result was an effortless 99% crash-free session rate and frictionless feature onboarding.`,
    category: "Mobile Architecture",
    readTime: "4 min read",
    author: "Abdulla Rauf",
    aiKeyTakeaways: [
      "Clean Architecture protects business logic from framework and third-party SDK dependencies.",
      "Abstract repository interfaces enable comprehensive unit testing and effortless mock generation.",
      "Strict layer separation simplifies onboarding and team mentoring across multi-developer sprints.",
    ],
    tags: ["Flutter", "Clean Architecture", "Team Leadership", "BLoC", "Testing"],
    featured: false,
  },
];

export const seedTechUpdates = [
  {
    title: "Flutter 3.x Deep Linking & Impeller Rendering Engine",
    category: "Mobile Performance",
    summary:
      "The Impeller engine is now standard on iOS and rolling out smoothly on Android, eliminating shader compilation stutter (jank) entirely.",
    engineerVerdict:
      "Essential for IoT and high-frequency animation dashboards where 60/120fps consistency is paramount. Migrating shaders to Impeller has removed all initial load stutter.",
    source: "Flutter Official Releases",
    tags: ["Flutter", "Impeller", "Performance"],
    date: "Sep 2026",
    impactLevel: "Critical",
  },
  {
    title: "Gemini 2.0 Multimodal Agents & Structured Tool Calling",
    category: "AI Engineering",
    summary:
      "Google's latest Gemini models offer native audio, vision, and ultra-fast function calling with sub-second response times.",
    engineerVerdict:
      "Opens new frontiers for voice-controlled IoT home automation and hands-free mobile diagnostic interfaces in industrial applications.",
    source: "Google DeepMind / AI Studio",
    tags: ["Gemini AI", "Agents", "IoT"],
    date: "Aug 2026",
    impactLevel: "High",
  },
  {
    title: "MQTT 5.0 vs WebSocket in Modern Smart-Home Mesh Gateways",
    category: "IoT Protocols",
    summary:
      "MQTT 5.0 brings user properties, reason codes, and topic aliases that significantly reduce packet overhead over constrained radio links.",
    engineerVerdict:
      "For battery-powered Zigbee and Z-Wave bridge controllers, MQTT 5.0 is vastly superior to standard WebSockets due to minimal header sizes and QoS 1/2 acknowledgements.",
    source: "IoT Standards Review",
    tags: ["MQTT", "Zigbee", "IoT", "Protocols"],
    date: "Aug 2026",
    impactLevel: "High",
  },
  {
    title: "Dart 3 Static Metaprogramming & Macros for State Management",
    category: "Dart Language",
    summary:
      "Dart macros reduce boilerplate code for JSON serialization and data classes by generating code in-memory during compilation.",
    engineerVerdict:
      "Drastically reduces build_runner runtimes in enterprise Clean Architecture codebases with dozens of data transfer objects (DTOs).",
    source: "Dart Team Updates",
    tags: ["Dart", "Macros", "Architecture"],
    date: "Jul 2026",
    impactLevel: "Moderate",
  },
];

export const personalBio = {
  name: "Abdulla Rauf",
  roleTitle: "Flutter Developer | Mobile Software Engineer | IoT & AI Integration",
  tagline: "I build scalable mobile, AI, IoT and full-stack products.",
  location: "Kerala, India",
  relocation: "Open to relocation across India & Europe — visa sponsorship required for Europe",
  phone: "+91 85890 19102",
  email: "abdullaraufputhenpurakkal@gmail.com",
  github: "https://github.com/Rauf77",
  linkedin: "https://linkedin.com/in/abdullarauf",
  summary:
    "Flutter Developer and Mobile Software Engineer with 4+ years of hands-on experience building cross-platform Android and iOS applications using Flutter and Dart. Delivered enterprise-grade solutions across IoT home automation, AI-driven recruitment, and school ERP platforms. Proficient in Clean Architecture, BLoC/Cubit state management, Firebase (Auth, Firestore, Cloud Functions), GCP, Node.js, MongoDB, and MQTT-based IoT communication. Experienced in Agile/Scrum workflows, Git version control, CI/CD pipelines, and deploying apps to the Google Play Store and Apple App Store. Proven track record of leading development teams and mentoring junior developers.",
  stats: [
    { label: "Years Hands-on Experience", value: "4+" },
    { label: "Smart Endpoints Controlled", value: "400+" },
    { label: "Production Crash-Free Rate", value: "99%" },
    { label: "Scene Automation Capacity", value: "1,024" },
    { label: "Recruiter Sourcing Boost", value: "~40%" },
  ],
  education: [
    {
      degree: "BSc Computer Science",
      institution: "Al Jamia Arts and Science College, Kerala",
      period: "2019 – 2022",
      type: "Formal Degree",
    },
    {
      degree: "Full-Stack Web Development",
      institution: "Udemy",
      period: "Certification",
      type: "Professional Course",
    },
    {
      degree: "Flutter & Dart Certification",
      institution: "First Logic Meta Lab",
      period: "Certification",
      type: "Specialized Training",
    },
  ],
  languages: [
    { name: "English", level: "Full Professional Proficiency" },
    { name: "Malayalam", level: "Native" },
  ],
};
