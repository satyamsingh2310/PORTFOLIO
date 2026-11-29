import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, Hammer, Activity, Compass, Target, Sparkles, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { about } = PORTFOLIO_DATA;

  const cardIcons = [
    <BookOpen className="w-5 h-5 text-indigo-400" />,
    <Target className="w-5 h-5 text-purple-400" />,
    <Hammer className="w-5 h-5 text-sky-400" />,
    <Activity className="w-5 h-5 text-emerald-400" />
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <Compass size={14} />
          <span>About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          {about.heading}
        </h2>
        <div className="mt-6 space-y-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          <p>{about.introP1}</p>
          <p>{about.introP2}</p>
          <p>{about.introP3}</p>
        </div>
      </div>

      {/* Bento Grid - 4 Interactive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {about.bentoCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group relative p-7 rounded-2xl bg-card-bg border border-border-color hover:border-accent/60 transition-all duration-300 card-glow flex flex-col justify-between"
          >
            {/* Top Bar of Card */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-secondary-bg border border-border-color/70 group-hover:border-accent/40 group-hover:bg-accent/10 transition-colors">
                    {cardIcons[index]}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-semibold text-accent tracking-wider">
                      {card.id} — {card.role}
                    </span>
                    <h3 className="text-xl font-bold text-primary-text group-hover:text-accent transition-colors">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm font-medium text-primary-text/90 mb-4">
                {card.summary}
              </p>

              {/* Bullet Points */}
              <ul className="space-y-2.5">
                {card.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5 text-sm text-secondary-text">
                    <CheckCircle2 size={15} className="text-accent/70 shrink-0 mt-0.5" />
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Subtle Indicator */}
            <div className="mt-6 pt-4 border-t border-border-color/60 flex items-center justify-between text-xs font-mono text-secondary-text/80">
              <span>Satyam Singh</span>
              <span className="text-accent group-hover:translate-x-1 transition-transform">
                Explore &rarr;
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Motto / Callout Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-card-bg via-secondary-bg to-card-bg border border-border-color text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
        <p className="text-xs font-mono uppercase tracking-widest text-accent mb-2">
          Core Operating Principle
        </p>
        <p className="text-xl sm:text-2xl font-bold text-primary-text tracking-tight">
          "{about.motto}"
        </p>
      </motion.div>
    </section>
  );
};

export default About;
