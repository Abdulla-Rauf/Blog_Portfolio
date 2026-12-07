import React from 'react';
import HeroSection from '../sections/HeroSection';
import ProjectsSection from '../sections/ProjectsSection';
import MarqueeSection from '../sections/MarqueeSection';
import SkillsSection from '../sections/SkillsSection';
import TechGamesSection from '../sections/TechGamesSection';
import ExperienceSection from '../sections/ExperienceSection';
import AboutSection from '../sections/AboutSection';
import IotShowcaseSection from '../sections/IotShowcaseSection';
import AiShowcaseSection from '../sections/AiShowcaseSection';
import BlogSection from '../sections/BlogSection';
import TechRadarSection from '../sections/TechRadarSection';
import ContactSection from '../sections/ContactSection';

export const HomePage = () => {
  return (
    <div className="w-full bg-[#F3EFE6] text-[#1D1D1B] selection:bg-[#F6B81D] selection:text-[#1D1D1B]">
      {/* SECTION 01: Public Notebook Hero + Floating Retro Tech Stickers */}
      <HeroSection />

      {/* SECTION 02: Featured Strip ("FEATURED" + 3 Clean Cards + Arrows) */}
      <ProjectsSection />

      {/* RETRO RUNNING STACK TICKER */}
      <MarqueeSection />

      {/* SECTION 03: Signature 5-Color "S T A C K" Band + Taped Checklist & Manifesto */}
      <SkillsSection />

      {/* SECTION 04: Playable Retro Tech-Stack Mini-Games Arcade */}
      <TechGamesSection />

      {/* SECTION 05: Experience Timeline & Capabilities */}
      <ExperienceSection />
      <AboutSection />

      {/* SECTION 06: Interactive IoT Hardware Workbench */}
      <IotShowcaseSection />

      {/* SECTION 07: Gemini AI Showcase */}
      <AiShowcaseSection />

      {/* SECTION 08: Tech Blog & Live Radar */}
      <BlogSection />
      <TechRadarSection />

      {/* SECTION 09: Contact Form & Direct Channels */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
