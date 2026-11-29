import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  ArrowUpRight,
  Github,
  Sprout,
  Dumbbell,
  Shield,
  Layers,
  ChevronRight,
  TrendingUp,
  Clock,
  Play,
  RotateCw,
  Sliders,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // HarvestHub interactive state
  const [selectedCrop, setSelectedCrop] = useState<'wheat' | 'rice' | 'mustard'>('wheat');
  const cropData = {
    wheat: {
      name: 'Wheat (Sharbati)',
      price: '₹2,450/qtl',
      demand: '+14.2%',
      bars: [45, 60, 35, 75, 55, 90, 70, 85, 95, 65],
    },
    rice: {
      name: 'Basmati Rice',
      price: '₹3,820/qtl',
      demand: '+21.8%',
      bars: [60, 70, 80, 65, 95, 85, 90, 100, 80, 90],
    },
    mustard: {
      name: 'Mustard Seeds',
      price: '₹5,100/qtl',
      demand: '+8.4%',
      bars: [30, 45, 50, 65, 70, 60, 75, 80, 70, 85],
    },
  };

  // Workout Today interactive state
  const [selectedExercise, setSelectedExercise] = useState<'squat' | 'deadlift' | 'press'>('squat');
  const workoutData = {
    squat: {
      name: 'Barbell Back Squat',
      set: 'Set 3 of 4 • 8 Reps',
      progress: '75%',
      cue: '90° Knee Angle & Upright Torso',
    },
    deadlift: {
      name: 'Romanian Deadlift',
      set: 'Set 2 of 3 • 10 Reps',
      progress: '50%',
      cue: 'Hinge Hips & Neutral Spine',
    },
    press: {
      name: 'Overhead Shoulder Press',
      set: 'Set 4 of 4 • 6 Reps',
      progress: '100%',
      cue: 'Full Lockout & Core Braced',
    },
  };

  // Security-101 interactive state
  const [permissionMode, setPermissionMode] = useState<'600' | '755' | '644'>('600');
  const permissionData = {
    '600': {
      cmd: 'chmod 600 id_ed25519',
      symbolic: '-rw-------',
      explanation: 'Owner read/write only. Vital for private keys and sensitive config files.',
      badge: 'Strict Security',
    },
    '755': {
      cmd: 'chmod 755 audit-script.sh',
      symbolic: '-rwxr-xr-x',
      explanation: 'Owner full permissions; group and others can read and execute binary.',
      badge: 'Standard Executable',
    },
    '644': {
      cmd: 'chmod 644 security-notes.md',
      symbolic: '-rw-r--r--',
      explanation: 'Owner read/write; group and others read-only. Standard for public docs.',
      badge: 'Public Read-Only',
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <FolderKanban size={14} />
          <span>Portfolio Work</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          Selected Projects
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          Turning ideas into experiments, and experiments into meaningful projects. A genuine look at software and concepts actively in development.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Project 1: HarvestHub (Large Bento Feature - 7 cols) */}
        {(() => {
          const p = PORTFOLIO_DATA.projects[0];
          const activeCrop = cropData[selectedCrop];

          return (
            <div className="lg:col-span-7">
              <TiltCard maxTilt={5} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-2xl bg-card-bg border border-border-color hover:border-emerald-500/50 card-glow transition-all flex flex-col justify-between overflow-hidden p-6 sm:p-8"
                >
                  <div>
                    {/* Header line */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <Sprout size={18} />
                        </span>
                        <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
                          {p.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {p.status}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/20">
                          SIH 2026 Team Project
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-primary-text group-hover:text-emerald-400 transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-secondary-text leading-relaxed">
                      {p.description}
                    </p>

                    {/* Custom AgriTech CSS/SVG Visual Preview with Interactive Controls */}
                    <div className="my-6 p-4 rounded-xl bg-[#080D0C] border border-emerald-950/70 font-mono text-xs overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between text-[11px] text-emerald-400/90 pb-2 mb-3 border-b border-emerald-950/80 gap-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp size={14} className="text-emerald-400" />
                          <span>AgriMarket Intelligence • APMC Benchmark</span>
                        </div>
                        {/* Interactive Crop Selector */}
                        <div className="flex items-center gap-1">
                          {(['wheat', 'rice', 'mustard'] as const).map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setSelectedCrop(c)}
                              className={`px-2 py-0.5 rounded text-[10px] capitalize transition-colors ${
                                selectedCrop === c
                                  ? 'bg-emerald-500 text-[#0B0D10] font-bold'
                                  : 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60'
                              }`}
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Abstract Agricultural Data Chart / Curves */}
                      <div className="relative h-28 w-full flex items-end justify-between gap-2 px-2 pt-4">
                        {/* SVG Curve */}
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                          <path
                            d="M 0,80 Q 80,30 160,50 T 320,20 T 480,40 T 600,10"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2.5"
                            strokeDasharray="4 2"
                          />
                        </svg>

                        {/* Bars representing regional mandi demand */}
                        {activeCrop.bars.map((val, idx) => (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1 z-10">
                            <div
                              style={{ height: `${val}%` }}
                              className="w-full bg-emerald-500/20 group-hover:bg-emerald-500/35 rounded-t transition-all duration-300 border-t border-emerald-500/40"
                            />
                            <span className="text-[9px] text-emerald-400/60 hidden sm:inline">
                              M{idx + 1}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 pt-2 border-t border-emerald-950/80 flex items-center justify-between text-[11px] text-secondary-text">
                        <span>
                          Crop: <strong className="text-emerald-300">{activeCrop.name}</strong>
                        </span>
                        <div className="flex items-center gap-3">
                          <span>
                            Fair Benchmark: <strong className="text-emerald-400">{activeCrop.price}</strong>
                          </span>
                          <span className="text-emerald-400 font-semibold">{activeCrop.demand}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-1.5 text-xs text-secondary-text mb-6">
                      {p.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-4 border-t border-border-color/60 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>View Project Details</span>
                      <ChevronRight size={16} />
                    </button>
                    <span className="text-xs font-mono text-secondary-text/70">
                      SIH 2026 Round 1 Qualified
                    </span>
                  </div>
                </motion.div>
              </TiltCard>
            </div>
          );
        })()}

        {/* Project 2: Workout Today (5 cols) */}
        {(() => {
          const p = PORTFOLIO_DATA.projects[1];
          const activeEx = workoutData[selectedExercise];

          return (
            <div className="lg:col-span-5">
              <TiltCard maxTilt={5} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="h-full rounded-2xl bg-card-bg border border-border-color hover:border-sky-500/50 card-glow transition-all flex flex-col justify-between overflow-hidden p-6 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                          <Dumbbell size={18} />
                        </span>
                        <span className="text-xs font-mono font-semibold text-sky-400 uppercase tracking-wider">
                          {p.category}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20">
                        {p.status}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-primary-text group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm text-secondary-text leading-relaxed">
                      {p.description}
                    </p>

                    {/* Custom Fitness Mobile UI Preview with Interactive Switches */}
                    <div className="my-6 p-4 rounded-xl bg-secondary-bg/80 border border-border-color font-mono text-xs">
                      <div className="w-full max-w-[260px] mx-auto rounded-xl bg-[#0D1117] border border-border-color p-3 shadow-md">
                        <div className="flex items-center justify-between text-[10px] text-secondary-text mb-2 pb-1 border-b border-border-color/40">
                          <span>SESSION MONITOR</span>
                          <span className="text-accent flex items-center gap-1 font-bold">
                            <Clock size={10} /> 00:45
                          </span>
                        </div>

                        {/* Interactive Exercise Tabs */}
                        <div className="flex gap-1 mb-2">
                          {(['squat', 'deadlift', 'press'] as const).map((ex) => (
                            <button
                              key={ex}
                              type="button"
                              onClick={() => setSelectedExercise(ex)}
                              className={`flex-1 py-1 rounded text-[9px] uppercase font-bold transition-colors ${
                                selectedExercise === ex
                                  ? 'bg-sky-500 text-[#0B0D10]'
                                  : 'bg-card-bg text-secondary-text hover:text-primary-text'
                              }`}
                            >
                              {ex}
                            </button>
                          ))}
                        </div>

                        <div className="p-2.5 rounded-lg bg-card-bg border border-border-color/60 mb-2">
                          <p className="text-[11px] font-bold text-primary-text">{activeEx.name}</p>
                          <p className="text-[9px] text-secondary-text">{activeEx.set}</p>
                          {/* Reps progress */}
                          <div className="w-full bg-border-color/40 h-1.5 rounded-full mt-2 overflow-hidden">
                            <div
                              style={{ width: activeEx.progress }}
                              className="bg-accent h-full rounded-full transition-all duration-300"
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[9px] text-secondary-text px-1">
                          <span>Visual Form Guide</span>
                          <span className="text-emerald-400 font-medium">{activeEx.cue}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-1.5 text-xs text-secondary-text mb-6">
                      {p.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border-color/60 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
                    >
                      <span>View Project Details</span>
                      <ChevronRight size={16} />
                    </button>
                    <span className="text-xs font-mono text-secondary-text/70">
                      Concept Stage
                    </span>
                  </div>
                </motion.div>
              </TiltCard>
            </div>
          );
        })()}

        {/* Project 3: Security-101 (12 cols) */}
        {(() => {
          const p = PORTFOLIO_DATA.projects[2];
          const activePerm = permissionData[permissionMode];

          return (
            <div className="lg:col-span-12">
              <TiltCard maxTilt={3} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="rounded-2xl bg-card-bg border border-border-color hover:border-purple-500/50 card-glow transition-all flex flex-col md:flex-row justify-between items-stretch overflow-hidden p-6 sm:p-8 gap-6"
                >
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          <Shield size={18} />
                        </span>
                        <span className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider">
                          {p.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          {p.status}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-primary-text group-hover:text-purple-400 transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-secondary-text leading-relaxed">
                        {p.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs font-mono">
                        <span className="px-2.5 py-1 rounded-md bg-secondary-bg border border-border-color text-secondary-text">
                          Linux Permissions
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-secondary-bg border border-border-color text-secondary-text">
                          Threat Analysis
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-secondary-bg border border-border-color text-secondary-text">
                          Terminal Automation
                        </span>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-border-color/60 flex flex-wrap items-center gap-4">
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-[#0B0D10] font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors"
                        >
                          <Github size={16} />
                          <span>View Repository</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}

                      <button
                        onClick={() => setSelectedProject(p)}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-secondary-text hover:text-primary-text transition-colors"
                      >
                        <span>Inspect Details</span>
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Terminal Bitmask Calculator on right */}
                  <div className="w-full md:w-96 rounded-xl bg-[#090C10] border border-border-color p-4 font-mono text-xs flex flex-col justify-between shadow-inner">
                    <div>
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-border-color/40 text-secondary-text/60">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[10px]">permission-tester.sh</span>
                      </div>

                      {/* Interactive Mode Pills */}
                      <div className="flex gap-1.5 mb-3">
                        {(['600', '755', '644'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setPermissionMode(mode)}
                            className={`flex-1 py-1 rounded text-[10px] font-bold transition-colors ${
                              permissionMode === mode
                                ? 'bg-purple-500 text-white'
                                : 'bg-card-bg text-secondary-text hover:bg-secondary-bg'
                            }`}
                          >
                            mode {mode}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-1.5 text-secondary-text text-[11px]">
                        <p className="text-purple-400 font-bold">$ {activePerm.cmd}</p>
                        <p className="text-emerald-400 font-mono text-sm tracking-wider">
                          {activePerm.symbolic}
                        </p>
                        <p className="text-secondary-text/90 text-[10px] leading-relaxed pt-1">
                          {activePerm.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 mt-3 border-t border-border-color/30 text-[10px] text-secondary-text/60 flex items-center justify-between">
                      <span>Status: {activePerm.badge}</span>
                      <span className="text-purple-400">Security-101</span>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </div>
          );
        })()}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
