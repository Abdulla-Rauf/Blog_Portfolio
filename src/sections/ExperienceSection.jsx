import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

const EXPERIENCES = [
  {
    id: 'waqttix',
    role: 'Software Developer & Team Lead',
    company: 'Waqttix LLP',
    location: 'Kerala, India',
    period: 'Nov 2025 – Present',
    isCurrent: true,
    tagColor: 'bg-[#F6B81D]',
    summary:
      'Leading Flutter mobile development and Clean Architecture across 2 live products (TalentBay & EduSyn ERP), mentoring 3+ engineers.',
    metrics: [
      { label: 'Products Led', value: '2 Live' },
      { label: 'Mentored', value: '3+ Devs' },
      { label: 'Time Saved', value: '~40%' },
      { label: 'Reliability', value: '99%' },
    ],
    bullets: [
      'Led Flutter mobile development and Clean Architecture implementation across 2 live products.',
      'Mentored 3+ developers on state management (BLoC/Cubit) and performance optimization.',
      'Built TalentBay Recruiter & Candidate apps using Flutter, Firebase, Node.js, GCP, and Gemini AI.',
      'Delivered EduSyn School ERP with live GPS bus tracking, attendance, report cards, and Stripe subscriptions.',
    ],
    techStack: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC', 'Firebase', 'GCP', 'Gemini AI', 'Node.js', 'Razorpay', 'Stripe'],
  },
  {
    id: 'confio',
    role: 'Flutter Developer — Lead Role',
    company: 'Confio Technologies',
    location: 'Kerala, India',
    period: 'Nov 2024 – Nov 2025',
    isCurrent: false,
    tagColor: 'bg-[#1885D8] text-white',
    summary:
      'Architected enterprise IoT smart-home automation systems for Medha & Jaquar scaling to 400+ endpoints and reducing UI lag by 35%.',
    metrics: [
      { label: 'Endpoints', value: '400+' },
      { label: 'Devices', value: '120+' },
      { label: 'Scenes', value: '1,024' },
      { label: 'Lag Drop', value: '-35%' },
    ],
    bullets: [
      'Built enterprise IoT automation apps: Medha by Confio and Jaquar Automation System.',
      'Supported multi-protocol hardware: MQTT, Zigbee, Z-Wave, and RS485.',
      'Optimized BLoC state management reducing UI lag by 35%.',
      'Published updates to Google Play Store and Apple App Store via CI/CD.',
    ],
    techStack: ['Flutter', 'MQTT', 'Zigbee', 'Z-Wave', 'RS485', 'GCP', 'BLoC', 'CI/CD'],
  },
  {
    id: 'independent',
    role: 'Independent Flutter Tutor & Developer',
    company: 'Self-Employed',
    location: 'Kerala, India',
    period: 'Aug 2022 – Oct 2024',
    isCurrent: false,
    tagColor: 'bg-[#F27BA5]',
    summary:
      'Delivered 10+ client Flutter applications end-to-end and mentored 20+ developers on BLoC, REST APIs, and Git workflows.',
    metrics: [
      { label: 'Apps Shipped', value: '10+' },
      { label: 'Mentored', value: '20+' },
      { label: 'Pattern', value: 'BLoC' },
    ],
    bullets: [
      'Developed 10+ Flutter applications covering UI, REST APIs, Firebase backend, and Play Store launches.',
      'Mentored 20+ students on Flutter/Dart fundamentals, BLoC, and Git workflows.',
    ],
    techStack: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'BLoC', 'Play Store'],
  },
  {
    id: 'firstlogic',
    role: 'Flutter Developer Intern',
    company: 'First Logic Meta Lab',
    location: 'Kerala, India',
    period: 'Oct 2021 – Jul 2022',
    isCurrent: false,
    tagColor: 'bg-[#EE4B22] text-white',
    summary:
      'Converted Figma designs into pixel-perfect Flutter interfaces and refactored legacy modules to boost code coverage by 20%.',
    metrics: [
      { label: 'Coverage', value: '+20%' },
      { label: 'Design', value: 'Pixel-Perfect' },
    ],
    bullets: [
      'Converted Figma designs into responsive, pixel-perfect Flutter UIs for Android & iOS.',
      'Refactored legacy codebase, boosting test coverage by 20%.',
    ],
    techStack: ['Flutter', 'Dart', 'Figma', 'Firebase Auth', 'Firestore', 'Unit Testing'],
  },
];

export const ExperienceSection = () => {
  const [expandedItems, setExpandedItems] = useState({
    waqttix: true,
    confio: false,
    independent: false,
    firstlogic: false,
  });

  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-3">
          <span className="inline-block px-2.5 py-0.5 bg-[#F6B81D] font-mono text-[10px] font-bold uppercase tracking-wider">
            LOGBOOK // 2021–NOW
          </span>
          <h2 className="font-display font-bold text-3xl uppercase text-[#1D1D1B] leading-tight">
            4+ YEARS OF <span className="font-serif italic font-normal">shipping</span>.
          </h2>
          <p className="font-mono text-xs text-[#6E6A61] leading-relaxed">
            Leading mobile teams, enterprise IoT networks, and Gemini AI deployments.
          </p>
        </div>

        <div className="lg:col-span-9 space-y-4">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = !!expandedItems[exp.id];
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="bg-white border border-[#1D1D1B]/25 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1D1D1B]/10 pb-3.5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-lg text-[#1D1D1B]">{exp.role}</h3>
                      <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${exp.tagColor}`}>
                        {exp.isCurrent ? 'CURRENT' : exp.company}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#6E6A61]">
                      <span className="font-bold text-[#1D1D1B]">{exp.company}</span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#EE4B22]" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#6E6A61] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#1885D8]" /> {exp.period}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      className="notebook-btn px-3 py-1 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide' : 'Notes'}</span>
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#4A4944] leading-relaxed">{exp.summary}</p>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden space-y-4 pt-2 border-t border-[#1D1D1B]/10"
                    >
                      {exp.metrics && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {exp.metrics.map((m, mi) => (
                            <div key={mi} className="p-2.5 bg-[#F3EFE6] border border-[#1D1D1B]/15">
                              <div className="font-bold text-base text-[#1D1D1B]">{m.value}</div>
                              <div className="font-mono text-[9px] uppercase text-[#6E6A61]">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="space-y-1.5">
                        {exp.bullets.map((bullet, bi) => (
                          <div key={bi} className="flex items-start gap-2 text-xs text-[#1D1D1B]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E5B] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech, ti) => (
                          <span
                            key={ti}
                            className="px-2 py-0.5 bg-[#EAE3D5] font-mono text-[10px] font-bold text-[#1D1D1B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
