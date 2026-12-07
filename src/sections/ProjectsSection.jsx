import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import MedhaIoTVisual from '../components/projects/MedhaIoTVisual';
import TalentBayAIVisual from '../components/projects/TalentBayAIVisual';
import EduSynERPVisual from '../components/projects/EduSynERPVisual';

const FEATURED_PROJECTS = [
  {
    number: '01',
    slug: 'medha-jaquar-iot-automation',
    title: 'Medha & Jaquar IoT',
    badge: 'NEW IOT',
    badgeColor: 'bg-[#F27BA5] text-[#1D1D1B]',
    category: 'ENTERPRISE IOT & AUTOMATION',
    client: 'Confio Technologies',
    role: 'Flutter Developer — Lead Role',
    date: 'NOV 2025',
    description:
      'Smart-home automation controlling 400+ endpoints over MQTT, Zigbee, Z-Wave & RS485.',
    technologies: ['Flutter', 'MQTT', 'Zigbee', 'Z-Wave', 'RS485', 'GCP'],
    VisualComponent: MedhaIoTVisual,
  },
  {
    number: '02',
    slug: 'talentbay-ai-recruitment',
    title: 'TalentBay AI',
    badge: 'GEMINI AI',
    badgeColor: 'bg-[#F6B81D] text-[#1D1D1B]',
    category: 'AI RECRUITMENT PLATFORM',
    client: 'Waqttix LLP',
    role: 'Software Developer & Team Lead',
    date: 'DEC 2025',
    description:
      'Dual Flutter apps with Gemini semantic matching (~40% faster hiring) & Razorpay billing.',
    technologies: ['Flutter', 'Firebase', 'Node.js', 'GCP', 'Gemini AI', 'Razorpay'],
    VisualComponent: TalentBayAIVisual,
  },
  {
    number: '03',
    slug: 'edusyn-school-erp',
    title: 'EduSyn School ERP',
    badge: 'LIVE ERP',
    badgeColor: 'bg-[#1885D8] text-white',
    category: 'MULTI-ROLE SCHOOL ERP',
    client: 'Waqttix LLP',
    role: 'Software Developer & Team Lead',
    date: 'JAN 2026',
    description:
      'Multi-role school ERP with live GPS bus tracking, report cards & Stripe subscriptions.',
    technologies: ['Flutter', 'Firebase', 'GCP', 'Stripe'],
    VisualComponent: EduSynERPVisual,
  },
];

export const ProjectsSection = () => {
  const { projects, setSelectedProject } = usePortfolio();
  const [offset, setOffset] = useState(0);

  const handleOpenDetails = (projData) => {
    const found = projects.find((p) => p.slug === projData.slug) || {
      ...projData,
      clientOrCompany: projData.client,
      techStack: projData.technologies,
      protocols: projData.technologies.filter((t) => ['MQTT', 'Zigbee', 'Z-Wave', 'RS485'].includes(t)),
    };
    setSelectedProject(found);
  };

  const ordered = [
    FEATURED_PROJECTS[offset % 3],
    FEATURED_PROJECTS[(offset + 1) % 3],
    FEATURED_PROJECTS[(offset + 2) % 3],
  ];

  return (
    <section id="work" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-10 sm:py-12">
      <span id="projects" className="sr-only" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: "FEATURED" Label + VIEW ALL (Matches Reference) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#1D1D1B]">
            FEATURED
          </div>
          <p className="font-mono text-[11px] text-[#6E6A61] leading-relaxed">
            Selected builds from enterprise IoT, Gemini AI &amp; Flutter.
          </p>
          <button
            type="button"
            onClick={() => handleOpenDetails(FEATURED_PROJECTS[0])}
            className="notebook-btn px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
          >
            VIEW ALL
          </button>
        </div>

        {/* Center: 3 Clean Notebook Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ordered.map((proj, index) => {
            const Visual = proj.VisualComponent;
            return (
              <motion.article
                key={proj.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  layout: { type: 'spring', stiffness: 320, damping: 28 },
                  duration: 0.35,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleOpenDetails(proj)}
                className="notebook-card p-3.5 flex flex-col justify-between gap-3 cursor-pointer relative group"
              >
                <div className="relative">
                  <span
                    className={`absolute top-2 left-2 z-10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${proj.badgeColor}`}
                  >
                    {proj.badge}
                  </span>
                  <Visual />
                </div>

                <div className="space-y-1 px-1">
                  <h3 className="font-bold text-sm text-[#1D1D1B] group-hover:text-[#EE4B22] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-[11px] text-[#6E6A61] leading-snug line-clamp-2">
                    {proj.description}
                  </p>
                </div>

                <div className="px-1 pt-2 border-t border-[#1D1D1B]/10 flex items-center justify-between font-mono text-[10px] text-[#6E6A61]">
                  <span>{proj.date}</span>
                  <span className="text-[#1D1D1B] font-bold inline-block group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Right: Circular Arrows */}
        <div className="lg:col-span-1 flex lg:flex-col items-center justify-end gap-2 pt-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1, rotate: -10 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOffset((o) => (o + 2) % 3)}
            aria-label="Previous project"
            className="w-8 h-8 rounded-full border border-[#1D1D1B]/40 bg-white hover:bg-[#F6B81D] hover:border-[#1D1D1B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOffset((o) => (o + 1) % 3)}
            aria-label="Next project"
            className="w-8 h-8 rounded-full border border-[#1D1D1B]/40 bg-white hover:bg-[#F6B81D] hover:border-[#1D1D1B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
