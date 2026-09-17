import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  fetchProjects,
  fetchExperience,
  fetchSkills,
  fetchBlogs,
  fetchTechUpdates,
  fetchBio,
} from '../services/api';

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [techUpdates, setTechUpdates] = useState([]);
  const [bio, setBio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Interactive Drawers / Modals
  const [isAICopilotOpen, setIsAICopilotOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [aiSummaryModal, setAiSummaryModal] = useState({ isOpen: false, title: '', content: '' });

  // Notifications / Toasts
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [projRes, expRes, skillsRes, blogsRes, radarRes, bioRes] = await Promise.allSettled([
        fetchProjects(),
        fetchExperience(),
        fetchSkills(),
        fetchBlogs(),
        fetchTechUpdates(),
        fetchBio(),
      ]);

      if (projRes.status === 'fulfilled' && projRes.value?.data) {
        setProjects(projRes.value.data);
      }
      if (expRes.status === 'fulfilled' && expRes.value?.data) {
        setExperience(expRes.value.data);
      }
      if (skillsRes.status === 'fulfilled' && skillsRes.value?.data) {
        setSkills(skillsRes.value.data);
      }
      if (blogsRes.status === 'fulfilled' && blogsRes.value?.data) {
        setBlogs(blogsRes.value.data);
      }
      if (radarRes.status === 'fulfilled' && radarRes.value?.data) {
        setTechUpdates(radarRes.value.data);
      }
      if (bioRes.status === 'fulfilled' && bioRes.value?.data) {
        setBio(bioRes.value.data);
      }
    } catch (err) {
      console.error('Failed to load portfolio context data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        experience,
        skills,
        blogs,
        techUpdates,
        bio,
        loading,
        activeSection,
        setActiveSection,
        isAICopilotOpen,
        setIsAICopilotOpen,
        selectedProject,
        setSelectedProject,
        aiSummaryModal,
        setAiSummaryModal,
        toast,
        showToast,
        reload: loadData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
