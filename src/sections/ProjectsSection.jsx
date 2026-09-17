import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, Sliders, Bot, Navigation } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MedhaIoTVisual from '../components/projects/MedhaIoTVisual';
import TalentBayAIVisual from '../components/projects/TalentBayAIVisual';
import EduSynERPVisual from '../components/projects/EduSynERPVisual';

const FEATURED_PROJECTS = [
  {
    number: '01',
    slug: 'medha-jaquar-iot-automation',
    title: 'Medha by Confio / Jaquar Automation System',
    category: 'ENTERPRISE IOT & AUTOMATION',
    client: 'Confio Technologies',
    role: 'Flutter Developer — Lead Role',
    description:
      'Enterprise IoT home automation applications for controlling smart devices including sensors, switches, dimmers and RGB lighting.',
    technologies: ['Flutter', 'MQTT', 'Zigbee', 'Z-Wave', 'RS485', 'GCP'],
    features: [
      'Smart device control',
      'Scene automation',
      'Zone management',
      'Energy monitoring',
      'Local connectivity',
      'Remote connectivity',
      'Cloud synchronization',
      '400+ endpoints',
      '120+ devices',
      'Up to 1,024 scenes',
    ],
    metrics: [
      { label: 'Smart Endpoints', value: '400+' },
      { label: 'Connected Devices', value: '120+' },
      { label: 'Scene Capacity', value: '1,024' },
      { label: 'UI Lag Reduction', value: '35%' },
    ],
    VisualComponent: MedhaIoTVisual,
  },
  {
    number: '02',
    slug: 'talentbay-ai-recruitment',
    title: 'TalentBay',
    category: 'AI RECRUITMENT PLATFORM',
    client: 'Waqttix LLP',
    role: 'Software Developer & Team Lead',
    description:
      'AI-driven recruitment platform connecting recruiters and candidates.',
    technologies: ['Flutter', 'Firebase', 'Node.js', 'GCP', 'Gemini AI', 'Razorpay'],
    features: [
      'Job posting',
      'AI candidate matching',
      'Skill assessments',
      'Real-time chat',
      'Recruiter application',
      'Candidate application',
      'Subscription billing',
      'Gemini AI integration',
    ],
    metrics: [
      { label: 'Recruiter Time Saved', value: '~40%' },
      { label: 'Crash-Free Rate', value: '99%' },
      { label: 'Platforms Deployed', value: 'Play Store & App Store' },
      { label: 'Billing Integration', value: 'Razorpay' },
    ],
    VisualComponent: TalentBayAIVisual,
  },
  {
    number: '03',
    slug: 'edusyn-school-erp',
    title: 'EduSyn School ERP',
    category: 'MULTI-ROLE SCHOOL ERP',
    client: 'Waqttix LLP',
    role: 'Software Developer & Team Lead',
    description:
      'Full-featured school ERP platform.',
    technologies: ['Flutter', 'Firebase', 'GCP', 'Stripe'],
    features: [
      'Attendance tracking',
      'Live GPS bus tracking',
      'Report card generation',
      'School management',
      'Parent functionality',
      'Teacher functionality',
      'Student functionality',
      'Admin functionality',
      'Premium subscriptions',
    ],
    metrics: [
      { label: 'Distinct Roles', value: '4 User Roles' },
      { label: 'Transit Telemetry', value: 'Live GPS Bus Tracking' },
      { label: 'Reporting', value: 'Automated Grade Cards' },
      { label: 'Subscription Billing', value: 'Stripe' },
    ],
    VisualComponent: EduSynERPVisual,
  },
];

export const ProjectsSection = () => {
  const { projects, setSelectedProject } = usePortfolio();

  const handleOpenDetails = (projData) => {
    // Find matching project from backend or fallback to projData
    const found = projects.find((p) => p.slug === projData.slug) || {
      ...projData,
      clientOrCompany: projData.client,
      techStack: projData.technologies,
      protocols: projData.technologies.filter((t) => ['MQTT', 'Zigbee', 'Z-Wave', 'RS485'].includes(t)),
    };
    setSelectedProject(found);
  };

  return (
    <section
      id="work"
      className="py-28 sm:py-36 bg-obsidian-950 border-b border-white/10 relative overflow-hidden"
    >
      <span id="projects" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 05 / FEATURED PROJECTS
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Editorial Product Drops & Case Studies
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 sm:mb-24">
          <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[76px] uppercase tracking-tight text-white leading-none max-w-4xl">
            SELECTED WORK.
          </h2>
          <div className="font-mono text-xs text-neutral-400">
            ENGINEERED WITH RIGOR &bull; PRODUCTION TESTED
          </div>
        </div>

        {/* Large Editorial Project Showcase Cards */}
        <div className="space-y-24 sm:space-y-32">
          {FEATURED_PROJECTS.map((proj, idx) => {
            const Visual = proj.VisualComponent;
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={proj.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6 }}
                className="relative border border-white/15 bg-obsidian-900 p-6 sm:p-10 md:p-14 transition-all duration-300 hover:border-volt/50 group"
              >
                {/* Giant Editorial Number in Background */}
                <div className="absolute top-4 right-6 pointer-events-none select-none editorial-num text-7xl sm:text-8xl md:text-9xl text-white/[0.04] group-hover:text-volt/10 transition-colors">
                  {proj.number}
                </div>

                <div
                  className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                    isReversed ? 'lg:grid-flow-dense' : ''
                  }`}
                >
                  {/* Content Area */}
                  <div
                    className={`space-y-6 ${
                      isReversed ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-6'
                    }`}
                  >
                    {/* Category & Client */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-2.5 py-1 bg-volt/10 text-volt border border-volt/30 font-mono text-[11px] uppercase tracking-widest font-bold">
                        {proj.category}
                      </span>
                      <span className="font-mono text-xs text-offwhite-400">
                        {proj.client} &bull; {proj.role}
                      </span>
                    </div>

                    {/* Project Title */}
                    <div>
                      <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-1">
                        PROJECT {proj.number}
                      </div>
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-tight group-hover:text-volt transition-colors">
                        {proj.title}
                      </h3>
                    </div>

                    {/* Short Description */}
                    <p className="text-offwhite-200 text-base sm:text-lg leading-relaxed font-sans">
                      {proj.description}
                    </p>

                    {/* Technology Stack Tags */}
                    <div className="space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-offwhite-400 font-bold">
                        Technology Stack:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.technologies.map((tech, ti) => (
                          <span
                            key={ti}
                            className="px-2.5 py-1 bg-surface border border-white/10 text-xs font-mono text-offwhite-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Metrics Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-surface border border-white/10">
                      {proj.metrics.map((m, mi) => (
                        <div key={mi} className="border-l-2 border-volt pl-2.5 space-y-0.5">
                          <div className="font-display font-black text-lg sm:text-xl text-white">
                            {m.value}
                          </div>
                          <div className="text-[10px] font-mono uppercase text-offwhite-400 line-clamp-1">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Features List */}
                    <div className="space-y-2.5 pt-2">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-offwhite-400 font-bold">
                        Core System Features:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {proj.features.map((feat, fi) => (
                          <div
                            key={fi}
                            className="flex items-center gap-2 text-xs text-offwhite-300 font-sans"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-volt flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* View Details Button */}
                    <div className="pt-4">
                      <button
                        onClick={() => handleOpenDetails(proj)}
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-black font-display text-xs font-black uppercase tracking-wider hover:bg-volt transition-all shadow-md cursor-pointer select-none"
                      >
                        <span>VIEW DETAILS & SPECS</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Large Visual Area (Abstract Technology Visual / Blueprint) */}
                  <div
                    className={`${
                      isReversed ? 'lg:col-span-6 lg:col-start-1' : 'lg:col-span-6'
                    }`}
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-volt/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-lg pointer-events-none" />
                      <Visual />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
