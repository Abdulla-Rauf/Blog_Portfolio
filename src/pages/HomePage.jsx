import React from 'react';
import HeroSection from '../sections/HeroSection';
import MarqueeSection from '../sections/MarqueeSection';
import AboutSection from '../sections/AboutSection';
import ExperienceSection from '../sections/ExperienceSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import IotShowcaseSection from '../sections/IotShowcaseSection';
import AiShowcaseSection from '../sections/AiShowcaseSection';
import BlogSection from '../sections/BlogSection';
import TechRadarSection from '../sections/TechRadarSection';
import ContactSection from '../sections/ContactSection';

export const HomePage = () => {
  return (
    <div className="w-full bg-[#060608] text-white selection:bg-[#D4FF00] selection:text-black">
      {/* SECTION 01: Hero - "BUILDING DIGITAL PRODUCTS." */}
      <HeroSection />

      {/* Editorial Ticker */}
      <MarqueeSection />

      {/* SECTION 02: Short Introduction - "Mobile. AI. IoT. Web." */}
      <AboutSection />

      {/* SECTION 03: Experience - "4+ YEARS OF BUILDING." */}
      <ExperienceSection />

      {/* SECTION 04: Technology Ecosystem - "THE STACK." */}
      <SkillsSection />

      {/* SECTION 05: Featured Projects - "SELECTED WORK." */}
      <ProjectsSection />

      {/* SECTION 06: IoT Showcase - "CONNECTING THE PHYSICAL WORLD." */}
      <IotShowcaseSection />

      {/* SECTION 07: AI Showcase - "BUILDING WITH INTELLIGENCE." */}
      <AiShowcaseSection />

      {/* SECTION 08: Tech Blog - "WHAT'S HAPPENING IN TECH." */}
      <BlogSection />
      <TechRadarSection />

      {/* SECTION 09: Contact - "LET'S BUILD." */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
