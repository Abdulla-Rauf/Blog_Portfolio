import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import AICopilotDrawer from '../components/ai/AICopilotDrawer';
import ProjectModal from '../components/ui/ProjectModal';
import AISummaryModal from '../components/ui/AISummaryModal';
import Toast from '../components/ui/Toast';
import Auth0ProfileModal from '../components/auth/Auth0ProfileModal';

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#1D1D1B] selection:bg-[#F6B81D] selection:text-[#1D1D1B] flex flex-col justify-between">
      <div className="w-full min-h-screen flex flex-col justify-between bg-[#F3EFE6]">
        <Navbar />
        <main id="main-content" tabIndex="-1" className="flex-grow outline-none">
          {children}
        </main>
        <Footer />
      </div>

      {/* Global Interactive Elements */}
      <AICopilotDrawer />
      <ProjectModal />
      <AISummaryModal />
      <Auth0ProfileModal />
      <Toast />
    </div>
  );
};

export default MainLayout;
