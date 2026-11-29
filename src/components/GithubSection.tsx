import React from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, FolderGit2, Star, GitFork, BookOpen, Terminal, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const GithubSection: React.FC = () => {
  const { github } = PORTFOLIO_DATA;

  return (
    <section id="github" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <Github size={14} />
          <span>Code &amp; Repositories</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          GitHub Profile &amp; Repositories
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          Explore my public repositories and technical notebooks hosted on GitHub. Focused on authentic learning and version control practices.
        </p>
      </div>

      {/* Profile Card & Featured Repo Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: GitHub Profile Card (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-card-bg border border-border-color flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-secondary-bg border border-border-color flex items-center justify-center text-primary-text shadow-sm">
                <Github size={36} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-text">
                  Satyam Singh
                </h3>
                <a
                  href={github.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-mono text-accent hover:underline flex items-center gap-1"
                >
                  @{github.username}
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            <p className="text-sm text-secondary-text leading-relaxed mb-6">
              {github.bio}
            </p>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary-bg border border-border-color">
                <span className="text-secondary-text">Platform</span>
                <span className="text-primary-text font-semibold">GitHub.com</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary-bg border border-border-color">
                <span className="text-secondary-text">Featured Repo</span>
                <span className="text-accent font-semibold">{github.featuredRepo}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary-bg border border-border-color">
                <span className="text-secondary-text">Focus Area</span>
                <span className="text-primary-text font-semibold">Systems &amp; AI Fundamentals</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-border-color/60">
            <a
              href={github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-[#0B0D10] font-semibold text-sm hover:bg-accent-hover transition-colors shadow-sm"
            >
              <Github size={16} />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Right: Featured Repository Detail & Activity Visual (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-card-bg border border-border-color flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold flex items-center gap-1.5">
                <FolderGit2 size={14} />
                <span>Featured Learning Repository</span>
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Public Repo
              </span>
            </div>

            <h4 className="text-2xl font-mono font-bold text-primary-text mb-2">
              {github.username} / {github.featuredRepo}
            </h4>

            <p className="text-sm text-secondary-text leading-relaxed mb-6">
              Security-101 is an active public repository documenting exploration of system security fundamentals, Linux file permissions, and technical notes through GitHub.
            </p>

            {/* Stylized Developer Activity Heatmap Pattern */}
            <div className="p-4 rounded-xl bg-secondary-bg border border-border-color mb-6 font-mono text-xs">
              <div className="flex items-center justify-between text-[11px] text-secondary-text mb-3">
                <span>Version Control Learning Flow</span>
                <span className="text-accent">Git Commit Disciplines</span>
              </div>

              {/* Grid of contribution cells representing consistent practice */}
              <div className="grid grid-flow-col grid-rows-4 gap-1.5 overflow-x-auto py-1">
                {Array.from({ length: 48 }).map((_, i) => {
                  const intensity = [
                    'bg-border-color/40',
                    'bg-accent/20',
                    'bg-accent/40',
                    'bg-accent/70',
                    'bg-accent'
                  ][(i * 3 + 1) % 5];
                  return (
                    <div
                      key={i}
                      className={`w-3.5 h-3.5 rounded-[3px] ${intensity} transition-colors hover:scale-125 cursor-pointer`}
                      title="Continuous learning progression"
                    />
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-secondary-text/70">
                <span>Disciplined practice</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-border-color/40" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent/30" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent/70" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-accent" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border-color/60 flex flex-wrap items-center justify-between gap-3">
            <a
              href={github.featuredRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:underline"
            >
              <span>Explore Security-101 on GitHub</span>
              <ArrowUpRight size={14} />
            </a>

            <span className="text-xs font-mono text-secondary-text/60">
              * Real public repository
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubSection;
