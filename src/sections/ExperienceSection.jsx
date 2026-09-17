import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Layers,
  Cpu,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import Badge from '../components/ui/Badge';

const EXPERIENCES = [
  {
    id: 'waqttix',
    role: 'Software Developer & Team Lead',
    company: 'Waqttix LLP',
    location: 'Kerala, India',
    period: 'Nov 2025 – Present',
    isCurrent: true,
    summary:
      'Leading Flutter mobile development and Clean Architecture across production mobile platforms, managing agile teams and mentoring engineers.',
    metrics: [
      { label: 'Products Led', value: '2 Live' },
      { label: 'Engineers Mentored', value: '3+' },
      { label: 'Recruiter Time Saved', value: '~40%' },
      { label: 'Session Reliability', value: '99%' },
    ],
    bullets: [
      'Led Flutter mobile development and Clean Architecture implementation across 2 live products.',
      'Mentored 3+ developers on state management (BLoC/Cubit) and performance optimization.',
      'Built TalentBay Recruiter & Candidate applications using Flutter, Firebase, Node.js, GCP, and Gemini AI.',
      'Engineered AI candidate matching, job posting, real-time chat, and Razorpay subscription billing.',
      'Delivered EduSyn School ERP with live GPS bus tracking, attendance management, report card generation, and Stripe subscriptions.',
      'Integrated Firebase Authentication, push notifications (FCM), and real-time Firestore sync.',
      'Managed Git branching strategy, code reviews, and Agile sprint planning using Jira.',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'Clean Architecture',
      'BLoC / Cubit',
      'Firebase',
      'GCP',
      'Gemini AI',
      'Node.js',
      'Razorpay',
      'Stripe',
      'FCM',
      'Git',
      'Jira',
    ],
  },
  {
    id: 'confio',
    role: 'Flutter Developer — Lead Role',
    company: 'Confio Technologies',
    location: 'Kerala, India',
    period: 'Nov 2024 – Nov 2025',
    isCurrent: false,
    summary:
      'Architected and engineered enterprise IoT smart-home automation systems for Medha and Jaquar Automation System across multiple hardware communication protocols.',
    metrics: [
      { label: 'Smart Endpoints', value: '400+' },
      { label: 'Connected Devices', value: '120+' },
      { label: 'Scene Capacity', value: '1,024' },
      { label: 'UI Lag Reduction', value: '35%' },
    ],
    bullets: [
      'Built enterprise IoT home automation applications: Medha by Confio and Jaquar Automation System.',
      'Scaled system to 400+ smart endpoints and 120+ devices with real-time energy monitoring and scene automation.',
      'Engineered local and cloud synchronization via MQTT and GCP.',
      'Supported multi-protocol hardware communication: MQTT, Zigbee, Z-Wave, and RS485 device protocols.',
      'Optimized BLoC-driven state management and reduced UI lag by 35% through widget rebuilding analysis and lazy loading.',
      'Led hardware communication debugging and unit testing for connected-device firmware integration.',
      'Published application updates to Google Play Store and Apple App Store following CI/CD pipelines.',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'MQTT',
      'Zigbee',
      'Z-Wave',
      'RS485',
      'GCP',
      'BLoC',
      'Energy Monitoring',
      'Scene Automation',
      'CI/CD',
      'Play Store',
      'App Store',
    ],
  },
  {
    id: 'independent',
    role: 'Independent Flutter Tutor & Developer',
    company: 'Self-employed',
    location: 'Kerala, India',
    period: 'Aug 2022 – Oct 2024',
    isCurrent: false,
    summary:
      'Delivered client mobile applications and mentored emerging software engineers on cross-platform mobile architecture.',
    metrics: [
      { label: 'Applications Delivered', value: '10+' },
      { label: 'Students Mentored', value: '20+' },
      { label: 'Architecture', value: 'BLoC' },
    ],
    bullets: [
      'Developed 10+ Flutter applications covering UI development, REST API integration, Firebase backend, and Play Store deployment.',
      'Mentored 20+ students on Flutter/Dart fundamentals, BLoC state management, Git workflows, and the mobile development lifecycle.',
      'Conducted practical workshops on responsive mobile design, state management patterns, and RESTful API consumption.',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'REST APIs',
      'Firebase',
      'BLoC',
      'Git Workflows',
      'Play Store Deployment',
      'Mentorship',
    ],
  },
  {
    id: 'firstlogic',
    role: 'Flutter Developer Intern',
    company: 'First Logic Meta Lab',
    location: 'Kerala, India',
    period: 'Oct 2021 – Jul 2022',
    isCurrent: false,
    summary:
      'Implemented responsive mobile interfaces from Figma specifications and boosted codebase reliability.',
    metrics: [
      { label: 'Code Coverage', value: '+20%' },
      { label: 'Design Fidelity', value: 'Pixel-Perfect' },
    ],
    bullets: [
      'Converted Figma designs into responsive, pixel-perfect Flutter UIs for Android and iOS.',
      'Integrated Firebase Authentication and Firestore for reactive data synchronization.',
      'Refactored legacy codebase, improving test suite reliability and boosting code coverage by 20%.',
    ],
    techStack: [
      'Flutter',
      'Dart',
      'Figma',
      'Firebase Auth',
      'Firestore',
      'Code Refactoring',
      'Unit Testing',
    ],
  },
];

export const ExperienceSection = () => {
  // Store expanded states for each experience item (all open by default on desktop, toggleable)
  const [expandedItems, setExpandedItems] = useState({
    waqttix: true,
    confio: true,
    independent: true,
    firstlogic: true,
  });

  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="py-28 sm:py-36 bg-obsidian-950 border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 03 / EXPERIENCE
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Career Chronology & Leadership
          </span>
        </div>

        {/* Section Heading: Exact requested "4+ YEARS OF BUILDING." */}
        <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[72px] uppercase tracking-tight text-white leading-none mb-16 max-w-5xl">
          4+ YEARS OF BUILDING.
        </h2>

        {/* Vertical Timeline Structure */}
        <div className="relative">
          {/* Vertical Timeline Spine Rail */}
          <div className="absolute top-4 bottom-4 left-4 md:left-8 w-[1.5px] bg-gradient-to-b from-volt via-white/20 to-white/5 pointer-events-none" />

          {/* Timeline Nodes List */}
          <div className="space-y-12 sm:space-y-16">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = !!expandedItems[exp.id];

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-12 md:pl-20 group"
                >
                  {/* Timeline Node Marker */}
                  <div
                    className={`absolute left-4 md:left-8 -translate-x-1/2 top-7 w-4 h-4 rounded-none border transition-all duration-300 ${
                      exp.isCurrent
                        ? 'bg-volt border-black ring-4 ring-volt/20'
                        : 'bg-obsidian-950 border-white/40 group-hover:border-volt group-hover:bg-volt/20'
                    }`}
                  >
                    {exp.isCurrent && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-volt rounded-full animate-ping" />
                    )}
                  </div>

                  {/* Editorial Timeline Card */}
                  <div className="editorial-card p-6 sm:p-8 md:p-10 border border-white/10 group-hover:border-white/25 transition-all">
                    {/* Header Row: Role, Company, Period */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                            {exp.role}
                          </h3>
                          {exp.isCurrent && (
                            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-volt/10 text-volt border border-volt/30 uppercase tracking-widest">
                              Current Role
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-offwhite-300">
                          <span className="text-white font-bold text-sm sm:text-base">
                            {exp.company}
                          </span>
                          <span className="text-zinc-600">&bull;</span>
                          <span className="flex items-center gap-1 text-zinc-400">
                            <MapPin className="w-3.5 h-3.5 text-volt" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Period & Collapse Trigger Button */}
                      <div className="flex items-center justify-between lg:justify-end gap-4">
                        <span className="font-mono text-xs sm:text-sm text-offwhite-400 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-volt" />
                          {exp.period}
                        </span>

                        <button
                          onClick={() => toggleExpand(exp.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-white/15 text-xs font-mono text-offwhite-300 hover:text-volt hover:border-volt transition-colors cursor-pointer"
                          aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        >
                          <span className="hidden sm:inline">
                            {isExpanded ? 'Collapse' : 'Expand'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-volt" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Verified Metrics Strip */}
                    {exp.metrics && exp.metrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-white/10">
                        {exp.metrics.map((m, mi) => (
                          <div key={mi} className="border-l-2 border-volt pl-3">
                            <div className="font-display font-black text-xl sm:text-2xl text-white">
                              {m.value}
                            </div>
                            <div className="text-[11px] font-mono uppercase text-offwhite-400 mt-0.5">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Expandable/Collapsible Content Area */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden space-y-6 pt-6"
                        >
                          {/* Deliverables Bullet List */}
                          <div className="space-y-3">
                            <div className="font-mono text-xs uppercase tracking-widest text-offwhite-400">
                              Key Responsibilities & Deliverables:
                            </div>
                            <div className="space-y-2.5">
                              {exp.bullets.map((bullet, bi) => (
                                <div
                                  key={bi}
                                  className="flex items-start gap-3 text-xs sm:text-sm text-offwhite-200 leading-relaxed font-sans"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-volt flex-shrink-0 mt-0.5" />
                                  <span>{bullet}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Technology Tags */}
                          <div className="pt-4 border-t border-white/10">
                            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-2.5">
                              Technologies & Tools:
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.techStack.map((tech, ti) => (
                                <span
                                  key={ti}
                                  className="px-2.5 py-1 bg-surface border border-white/10 text-[11px] font-mono text-offwhite-300 hover:border-volt/40 transition-colors"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
