import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import AICopilotDrawer from '../components/ai/AICopilotDrawer';
import ProjectModal from '../components/ui/ProjectModal';
import AISummaryModal from '../components/ui/AISummaryModal';
import Toast from '../components/ui/Toast';

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-obsidian-950 text-white selection:bg-volt selection:text-black flex flex-col justify-between">
      <Navbar />
      <main id="main-content" tabIndex="-1" className="flex-grow outline-none">{children}</main>
      <Footer />

      {/* Global Interactive Elements */}
      <AICopilotDrawer />
      <ProjectModal />
      <AISummaryModal />
      <Toast />
    </div>
  );
};

export default MainLayout;
