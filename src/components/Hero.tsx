import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, Terminal, Cpu, Brain, Layers, GitBranch, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import HeroBackground from './HeroBackground';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Interactive Canvas Background */}
      <HeroBackground />

      {/* Background Grid Pattern & Radial Gradient Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-accent/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Abstract Tech Badges / Pills (Desktop) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto">
        {/* Top Left Badge */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute top-24 left-12 px-3.5 py-1.5 rounded-full glass-panel flex items-center gap-2 text-xs font-mono text-secondary-text shadow-sm"
        >
          <Cpu size={14} className="text-accent animate-pulse" />
          <span>Python &amp; C++</span>
        </motion.div>

        {/* Top Right Badge */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-28 right-16 px-3.5 py-1.5 rounded-full glass-panel flex items-center gap-2 text-xs font-mono text-secondary-text shadow-sm"
        >
          <Brain size={14} className="text-purple-400" />
          <span>AI &amp; Neural Logic</span>
        </motion.div>

        {/* Mid Left Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute top-2/3 left-8 px-3.5 py-1.5 rounded-full glass-panel flex items-center gap-2 text-xs font-mono text-secondary-text shadow-sm"
        >
          <Terminal size={14} className="text-emerald-400" />
          <span>Linux &amp; CLI Systems</span>
        </motion.div>

        {/* Mid Right Badge */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="absolute top-3/5 right-12 px-3.5 py-1.5 rounded-full glass-panel flex items-center gap-2 text-xs font-mono text-secondary-text shadow-sm"
        >
          <GitBranch size={14} className="text-sky-400" />
          <span>Git &amp; Open Source</span>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Status Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card-bg border border-border-color shadow-sm mb-6"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-medium text-secondary-text tracking-wide">
            {PORTFOLIO_DATA.personal.status}
          </span>
        </motion.div>

        {/* Main Heading & Expressive Animated Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-3"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-primary-text leading-[1.1]">
            Hi, I'm{' '}
            <span className="text-gradient relative inline-block">
              {PORTFOLIO_DATA.personal.name}.
              {/* Minimal geometric corner accent */}
              <span className="absolute -top-1 -right-3 text-accent text-xs font-mono select-none hidden sm:inline">
                ✦
              </span>
            </span>
          </h1>

          {/* Professional Title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-accent tracking-tight">
            {PORTFOLIO_DATA.personal.title}
          </h2>

          {/* Supporting Line */}
          <p className="text-sm sm:text-base font-mono text-secondary-text max-w-2xl mx-auto pt-1">
            {PORTFOLIO_DATA.personal.supportingLine}
          </p>
        </motion.div>

        {/* Tagline Box with subtle glass border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 px-4 py-2 rounded-xl bg-card-bg/60 border border-border-color/80 backdrop-blur-sm max-w-xl mx-auto"
        >
          <p className="text-sm sm:text-base font-medium text-primary-text flex items-center justify-center gap-2">
            <Sparkles size={16} className="text-accent shrink-0" />
            <span>"{PORTFOLIO_DATA.personal.tagline}"</span>
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 text-base sm:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed"
        >
          {PORTFOLIO_DATA.personal.heroIntro}
        </motion.p>

        {/* STRICT HERO CTA BUTTONS: EXACTLY TWO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Button 1: Explore My Work */}
          <button
            onClick={() => scrollTo('projects')}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-accent text-[#0B0D10] font-semibold text-sm shadow-[0_4px_20px_var(--accent-glow)] hover:shadow-[0_6px_25px_var(--accent-glow)] hover:bg-accent-hover transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore My Work</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>

          {/* Button 2: Contact Me */}
          <button
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-card-bg/90 hover:bg-card-bg text-primary-text font-medium text-sm border border-border-color hover:border-accent transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
          >
            <Mail size={16} className="text-secondary-text group-hover:text-accent" />
            <span>Contact Me</span>
          </button>
        </motion.div>

        {/* Minimal Geometric Visual & Code Aesthetic Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 pt-8 border-t border-border-color/60 w-full max-w-3xl flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-secondary-text"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Newton School of Tech</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>B.Tech in CS &amp; AI</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>SIH 2026 First Round Qualified</span>
          </div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.button
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          aria-label="Scroll down to About section"
          className="mt-8 p-2 text-secondary-text hover:text-accent transition-colors flex flex-col items-center gap-1.5 group cursor-pointer"
        >
          <span className="text-[11px] font-mono tracking-widest uppercase opacity-70 group-hover:opacity-100">
            Scroll Down
          </span>
          <ArrowDown size={14} className="animate-bounce text-accent" />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
