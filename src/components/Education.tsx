import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <GraduationCap size={14} />
          <span>Academic Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          My Academic Journey
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          Grounding curiosity in rigorous computer science coursework, mathematical foundations, and real-world system experiments.
        </p>
      </div>

      {/* Modern Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l border-border-color/80 space-y-10 max-w-4xl">
        {education.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative group"
          >
            {/* Timeline Glowing Node */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-card-bg border-2 border-accent flex items-center justify-center text-accent shadow-sm group-hover:scale-110 transition-transform">
              <span className="w-2 h-2 rounded-full bg-accent" />
            </div>

            {/* Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-card-bg border border-border-color hover:border-accent/50 card-glow transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono font-semibold text-accent uppercase tracking-wider">
                  {item.institution}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/20">
                    {item.status}
                  </span>
                  {item.percentage && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      Score: {item.percentage}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-primary-text group-hover:text-accent transition-colors">
                {item.degree}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-secondary-text leading-relaxed">
                {item.description}
              </p>

              {/* Highlights */}
              <div className="mt-4 pt-4 border-t border-border-color/60 space-y-2">
                {item.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-secondary-text">
                    <CheckCircle size={15} className="text-accent shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
