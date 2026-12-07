import React from 'react';
import { X, Github, CheckCircle2, Sparkles } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1D1D1B]/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#F3EFE6] border border-[#1D1D1B] text-[#1D1D1B] shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 sm:p-5 bg-[#F6B81D] border-b border-[#1D1D1B]">
          <div className="flex items-center gap-3">
            <Badge variant="white">{selectedProject.category}</Badge>
            {selectedProject.period && (
              <span className="font-mono text-xs font-bold">{selectedProject.period}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            className="p-1.5 bg-white border border-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-10 space-y-6">
          <div>
            <h2 className="font-bold text-2xl sm:text-3xl uppercase text-[#1D1D1B]">
              {selectedProject.title}
            </h2>
            {selectedProject.subtitle && (
              <p className="mt-1 text-[#1885D8] font-mono text-xs font-bold">
                {selectedProject.subtitle}
              </p>
            )}
            <div className="mt-2 text-[#6E6A61] text-xs font-mono">
              Client:{' '}
              <span className="text-[#1D1D1B] font-bold">
                {selectedProject.clientOrCompany || selectedProject.client}
              </span>{' '}
              &bull; Role: <span className="text-[#1D1D1B] font-bold">{selectedProject.role}</span>
            </div>
          </div>

          {selectedProject.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedProject.metrics.map((m, i) => (
                <div key={i} className="p-3 bg-white border border-[#1D1D1B]/25">
                  <div className="font-bold text-xl text-[#1D1D1B]">{m.value}</div>
                  <div className="text-[10px] font-mono uppercase text-[#6E6A61]">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="p-5 bg-white border border-[#1D1D1B]/25">
            <h4 className="font-mono text-xs font-bold uppercase text-[#EE4B22] mb-2">
              System Architecture &amp; Overview
            </h4>
            <p className="text-xs sm:text-sm text-[#4A4944] leading-relaxed">
              {selectedProject.overview || selectedProject.description}
            </p>
          </div>

          {selectedProject.architecturePoints && (
            <div className="p-5 bg-white border border-[#1D1D1B]/25">
              <h4 className="font-mono text-xs font-bold uppercase text-[#1885D8] mb-3">
                Key Technical Pillars
              </h4>
              <div className="space-y-2">
                {selectedProject.architecturePoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1D1D1B]">
                    <CheckCircle2 className="w-4 h-4 text-[#2E9E5B] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedProject.challenges && selectedProject.challenges.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-xs font-bold uppercase text-[#1D1D1B]">
                Engineering Challenges &amp; Solutions
              </h4>
              {selectedProject.challenges.map((ch, idx) => (
                <div key={idx} className="p-4 bg-white border border-[#1D1D1B]/25 space-y-1.5 text-xs">
                  <div className="font-mono font-bold text-[#EE4B22] uppercase">
                    Challenge: {ch.problem}
                  </div>
                  <div className="text-[#1D1D1B]">
                    <strong>Solution:</strong> {ch.solution}
                  </div>
                  {ch.impact && (
                    <div className="text-[#2E9E5B] font-mono font-bold">&rarr; Impact: {ch.impact}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-bold uppercase text-[#1D1D1B] mb-2.5">
              Technologies &amp; Protocols
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedProject.techStack?.map((t, idx) => (
                <Badge key={idx} variant="white">{t}</Badge>
              ))}
              {selectedProject.protocols?.map((p, idx) => (
                <Badge key={idx} variant="volt">{p}</Badge>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-[#1D1D1B]/20 flex flex-wrap items-center justify-between gap-4">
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

            <Button onClick={handleAskAIAboutProject} variant="primary" size="sm">
              <Sparkles className="w-4 h-4 mr-2 text-[#F6B81D]" /> Ask Gemini AI
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
