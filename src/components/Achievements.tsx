import React from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  Sparkles,
  Milestone,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import TiltCard from './TiltCard';

export const Achievements: React.FC = () => {
  const { achievements } = PORTFOLIO_DATA;
  const { featured, milestones } = achievements;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 70;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <Milestone size={14} />
          <span>Milestones &amp; Honors</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          {achievements.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          {achievements.subheading}
        </p>
      </div>

      {/* FEATURED ACHIEVEMENT CARD: SIH 2026 */}
      <TiltCard maxTilt={4} className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-b from-[#141820] to-card-bg border-2 border-accent/60 shadow-[0_12px_40px_var(--accent-glow)] p-6 sm:p-10 overflow-hidden"
        >
        {/* Animated Glow Halo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Decorative corner sparkles */}
        <div className="absolute top-6 right-8 text-accent/40 font-mono text-xs hidden sm:block">
          ✦ OFFICIAL QUALIFIER ✦
        </div>

        <div className="relative z-10">
          {/* Badge & Trophy Header */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-accent text-[#0B0D10] shadow-[0_0_20px_var(--accent-glow)]">
              <Trophy size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-accent/20 text-accent border border-accent/40">
                  {featured.status}
                </span>
                <span className="text-xs font-mono text-secondary-text">
                  Project: {featured.project} • {featured.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary-text mt-1">
                {featured.title}
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-primary-text/90 leading-relaxed max-w-3xl mt-2">
            "{featured.description}"
          </p>

          {/* Key Facts / Authenticity Guarantee */}
          <div className="mt-8 pt-6 border-t border-border-color/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-card-bg/80 border border-border-color">
              <span className="text-secondary-text block">Hackathon Edition</span>
              <span className="text-primary-text font-bold text-sm mt-0.5 block">Smart India Hackathon 2026</span>
            </div>
            <div className="p-3 rounded-xl bg-card-bg/80 border border-border-color">
              <span className="text-secondary-text block">Team Project</span>
              <button
                onClick={() => scrollTo('projects')}
                className="text-accent font-bold text-sm mt-0.5 hover:underline inline-flex items-center gap-1"
              >
                HarvestHub <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-card-bg/80 border border-border-color">
              <span className="text-secondary-text block">Verified Status</span>
              <span className="text-emerald-400 font-bold text-sm mt-0.5 block">First Round Qualified</span>
            </div>
          </div>
        </div>
      </motion.div>
    </TiltCard>

      {/* OTHER LEARNING MILESTONES */}
      <div>
        <h3 className="text-2xl font-bold text-primary-text mb-6">
          Learning &amp; Growth Milestones
        </h3>

        {/* Milestone Timeline / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-5 rounded-2xl bg-card-bg border border-border-color hover:border-accent/40 card-glow transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-secondary-bg border border-border-color text-accent">
                    {milestone.tag}
                  </span>
                  <CheckCircle2 size={16} className="text-emerald-400/80" />
                </div>

                <h4 className="text-base font-bold text-primary-text mb-2">
                  {milestone.title}
                </h4>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                  {milestone.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-color/40 text-[10px] font-mono text-secondary-text/60">
                <span>Milestone #{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Authenticity notice */}
        <div className="mt-8 text-center text-xs text-secondary-text font-mono">
          <span>* Authentic timeline highlighting genuine learning and hackathon qualification steps without inflated awards.</span>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
