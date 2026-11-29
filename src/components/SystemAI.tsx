import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Shield,
  GitBranch,
  Layers,
  ArrowUpRight,
  Github,
  HardDrive,
  FileCode,
  Lock,
  GitPullRequest,
  Check,
  Copy,
  FolderGit2,
  Code2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import InteractiveTerminal from './InteractiveTerminal';

export const SystemAI: React.FC = () => {
  const { systemAI } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const cloneCommand = `git clone ${systemAI.featuredRepo.url}.git`;

  const copyClone = () => {
    navigator.clipboard.writeText(cloneCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="sai" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <Terminal size={14} />
          <span>System &amp; AI Essentials</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          {systemAI.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          {systemAI.subheading} Exploring how computational hardware, Unix-like kernels, file permissions, and intelligent learning agents intertwine.
        </p>
      </div>

      {/* Featured Repository: Security-101 */}
      <div className="mb-14">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">
            Featured Repository
          </span>
          <span className="text-xs font-mono text-secondary-text">
            Public Learning Project
          </span>
        </div>

        <div className="relative rounded-2xl bg-card-bg border border-border-color hover:border-accent/60 transition-all duration-300 overflow-hidden shadow-lg">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-secondary-bg border border-border-color text-primary-text">
                  <Github size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl sm:text-3xl font-bold text-primary-text font-mono">
                      {systemAI.featuredRepo.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {systemAI.featuredRepo.status}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-secondary-text mt-1">
                    {systemAI.featuredRepo.category} • {systemAI.featuredRepo.platform}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={systemAI.featuredRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-[#0B0D10] font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors shadow-sm"
                >
                  <Github size={16} />
                  <span>View Repository</span>
                  <ArrowUpRight size={14} />
                </a>

                <button
                  onClick={copyClone}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-bg hover:bg-card-bg text-secondary-text hover:text-primary-text text-xs sm:text-sm border border-border-color font-mono transition-colors"
                  title="Copy git clone command"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy clone'}</span>
                </button>
              </div>
            </div>

            <p className="text-sm sm:text-base text-secondary-text leading-relaxed max-w-3xl mb-6">
              {systemAI.featuredRepo.description}
            </p>

            {/* Topics / Focus Areas */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-lg bg-secondary-bg border border-border-color text-secondary-text">
                #cybersecurity-fundamentals
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary-bg border border-border-color text-secondary-text">
                #linux-file-permissions
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary-bg border border-border-color text-secondary-text">
                #system-security-concepts
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary-bg border border-border-color text-secondary-text">
                #github-learning-log
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Live Terminal Sandbox */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Code2 size={16} className="text-accent" />
            <h3 className="text-lg font-bold text-primary-text">
              Live Terminal Inspector
            </h3>
          </div>
          <span className="text-xs font-mono text-secondary-text">
            Try typing 'help' or clicking quick commands
          </span>
        </div>

        <InteractiveTerminal />
      </div>

      {/* Grid of System & AI Fundamental Topics */}
      <div className="mb-20">
        <h3 className="text-xl sm:text-2xl font-bold text-primary-text mb-6">
          Core Domains of Exploration
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemAI.concepts.map((concept, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-card-bg border border-border-color hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <h4 className="text-sm font-bold text-primary-text">
                  {concept.title}
                </h4>
              </div>
              <p className="text-xs text-secondary-text leading-relaxed">
                {concept.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Open-Source Contribution Journey (Vertical Timeline) */}
      <div>
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-2">
            <GitPullRequest size={14} />
            <span>Open-Source Journey</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-primary-text">
            My Path into Open-Source Development
          </h3>
          <p className="mt-2 text-sm text-secondary-text max-w-xl">
            Currently learning the ropes of open-source collaboration step-by-step: reading codebases, understanding workflows, and preparing for initial contributions.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-border-color/80 space-y-8 my-8">
          {systemAI.openSourceTimeline.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-card-bg border-2 border-accent flex items-center justify-center text-[10px] font-mono font-bold text-accent shadow-sm group-hover:scale-110 transition-transform">
                {item.step}
              </div>

              <div className="p-5 rounded-xl bg-card-bg border border-border-color group-hover:border-accent/50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-bold text-primary-text group-hover:text-accent transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-xs font-mono text-secondary-text/60">
                    Phase {item.step}
                  </span>
                </div>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Authentic note */}
        <div className="p-4 rounded-xl bg-card-bg/60 border border-border-color/60 text-xs font-mono text-secondary-text flex items-center gap-2">
          <span className="text-accent">ℹ</span>
          <span>
            Authentic Note: Currently learning open-source etiquette and workflow mechanics. No external pull requests or commits are claimed prematurely.
          </span>
        </div>
      </div>
    </section>
  );
};

export default SystemAI;
