import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, ArrowUpRight, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from './Button';
import Badge from './Badge';

export const ProjectModal = () => {
  const { selectedProject, setSelectedProject, setIsAICopilotOpen } = usePortfolio();

  if (!selectedProject) return null;

  const handleAskAIAboutProject = () => {
    setSelectedProject(null);
    setIsAICopilotOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-obsidian-900 border border-white/15 text-white shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        {/* Header bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-6 bg-obsidian-900/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3">
            <Badge variant="volt">{selectedProject.category}</Badge>
            <span className="font-mono text-xs text-zinc-400">{selectedProject.period}</span>
          </div>
          <button
            onClick={() => setSelectedProject(null)}
            className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-white/20"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 space-y-8">
          {/* Title & Tagline */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
              {selectedProject.title}
            </h2>
            <p className="mt-2 text-volt font-mono text-xs sm:text-sm tracking-wide">
              {selectedProject.subtitle}
            </p>
            <div className="mt-2 text-zinc-400 text-xs font-mono">
              Client / Organization: <span className="text-white font-medium">{selectedProject.clientOrCompany}</span> &bull; Role: <span className="text-white font-medium">{selectedProject.role}</span>
            </div>
          </div>

          {/* Key Metrics Bar */}
          {selectedProject.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-surface-card border border-white/10">
              {selectedProject.metrics.map((m, i) => (
                <div key={i} className="border-l-2 border-volt pl-3">
                  <div className="font-display text-xl sm:text-2xl font-black text-white">{m.value}</div>
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">{m.label}</div>
                  {m.detail && <div className="text-[10px] text-zinc-500 mt-0.5">{m.detail}</div>}
                </div>
              ))}
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
              System Architecture & Overview
            </h4>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {selectedProject.overview || selectedProject.description}
            </p>
          </div>

          {/* Architecture Highlights */}
          {selectedProject.architecturePoints && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
                Key Technical Architectural Pillars
              </h4>
              <div className="space-y-2.5">
                {selectedProject.architecturePoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-volt flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hard Engineering Challenges */}
          {selectedProject.challenges && selectedProject.challenges.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
                Engineering Challenges & Measurable Solutions
              </h4>
              <div className="space-y-4">
                {selectedProject.challenges.map((ch, idx) => (
                  <div key={idx} className="p-4 bg-surface border border-white/10 space-y-2">
                    <div className="text-xs font-mono text-red-400 uppercase tracking-wider">
                      Challenge: {ch.problem}
                    </div>
                    <div className="text-xs text-zinc-300">
                      <strong className="text-volt">Solution:</strong> {ch.solution}
                    </div>
                    {ch.impact && (
                      <div className="text-xs text-emerald-400 font-mono">
                        &rarr; Impact: {ch.impact}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack & Hardware Protocols */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
              Technologies & Protocols
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedProject.techStack?.map((t, idx) => (
                <Badge key={idx} variant="default">{t}</Badge>
              ))}
              {selectedProject.protocols?.map((p, idx) => (
                <Badge key={idx} variant="volt">{p}</Badge>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {selectedProject.links?.liveUrl && (
                <Button href={selectedProject.links.liveUrl} target="_blank" variant="volt" size="sm" icon>
                  Live Deployment
                </Button>
              )}
              {selectedProject.links?.github && (
                <Button href={selectedProject.links.github} target="_blank" variant="outline" size="sm">
                  <Github className="w-4 h-4 mr-2" /> GitHub Repo
                </Button>
              )}
            </div>

            <Button onClick={handleAskAIAboutProject} variant="outline" size="sm">
              <Sparkles className="w-4 h-4 mr-2 text-volt" /> Ask Gemini AI About This Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
