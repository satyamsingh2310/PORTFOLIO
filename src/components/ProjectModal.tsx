import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Target, Code } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-card-bg border border-border-color rounded-2xl shadow-2xl z-10 overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-6 border-b border-border-color/80 bg-secondary-bg/50">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                  {project.category}
                </span>
                <span className="text-secondary-text text-xs">•</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                  {project.status}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-primary-text">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-secondary-text hover:text-primary-text hover:bg-card-bg transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-secondary-text mb-2 flex items-center gap-1.5">
                <Target size={14} className="text-accent" />
                <span>Overview &amp; Problem Statement</span>
              </h4>
              <p className="text-sm sm:text-base text-primary-text/90 leading-relaxed">
                {project.details.overview}
              </p>
            </div>

            {/* Core Objectives */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-secondary-text mb-2 flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <span>Core Project Objectives</span>
              </h4>
              <ul className="space-y-2">
                {project.details.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-secondary-text">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Focus */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-secondary-text mb-2 flex items-center gap-1.5">
                <Code size={14} className="text-indigo-400" />
                <span>Technical Focus &amp; Implementation</span>
              </h4>
              <ul className="space-y-2">
                {project.details.technicalFocus.map((tech, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-secondary-text">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0 mt-2" />
                    <span className="leading-relaxed">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Role & Scope */}
            <div className="p-4 rounded-xl bg-secondary-bg/60 border border-border-color text-xs text-secondary-text font-mono">
              <span className="text-primary-text font-semibold">Scope: </span>
              {project.details.roleAndScope}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-6 border-t border-border-color bg-secondary-bg/40 flex items-center justify-between">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-[#0B0D10] font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors"
              >
                <Github size={16} />
                <span>View on GitHub</span>
                <ExternalLink size={14} />
              </a>
            ) : (
              <span className="text-xs font-mono text-secondary-text">
                Repository in private team stage for SIH 2026
              </span>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-card-bg text-secondary-text hover:text-primary-text text-xs sm:text-sm border border-border-color transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
