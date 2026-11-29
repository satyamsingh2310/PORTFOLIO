import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Cpu,
  Binary,
  GitFork,
  Boxes,
  Lightbulb,
  Sparkles,
  Network,
  Brain,
  Activity,
  Zap,
  GitBranch,
  Github,
  Laptop,
  Terminal,
  TerminalSquare,
  Wrench,
  Search,
  Filter
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolioData';

// Map iconName strings to Lucide components
const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-accent" />,
  Cpu: <Cpu className="w-5 h-5 text-blue-400" />,
  Binary: <Binary className="w-5 h-5 text-emerald-400" />,
  GitFork: <GitFork className="w-5 h-5 text-sky-400" />,
  Boxes: <Boxes className="w-5 h-5 text-amber-400" />,
  Lightbulb: <Lightbulb className="w-5 h-5 text-yellow-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-purple-400" />,
  Network: <Network className="w-5 h-5 text-rose-400" />,
  Brain: <Brain className="w-5 h-5 text-violet-400" />,
  Activity: <Activity className="w-5 h-5 text-cyan-400" />,
  Zap: <Zap className="w-5 h-5 text-amber-300" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-400" />,
  Github: <Github className="w-5 h-5 text-primary-text" />,
  Laptop: <Laptop className="w-5 h-5 text-blue-400" />,
  Terminal: <Terminal className="w-5 h-5 text-emerald-400" />,
  SquareTerminal: <TerminalSquare className="w-5 h-5 text-teal-400" />,
};

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'languages', label: 'Programming Languages' },
  { id: 'fundamentals', label: 'CS Fundamentals' },
  { id: 'ai', label: 'AI & Emerging Tech' },
  { id: 'tools', label: 'Developer Tools' },
];

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSkills = PORTFOLIO_DATA.skills.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.status.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusBadge = (status: SkillItem['status']) => {
    switch (status) {
      case 'Learning':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
            ● Learning
          </span>
        );
      case 'Exploring':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            ✦ Exploring
          </span>
        );
      case 'Foundational':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ✓ Foundational
          </span>
        );
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
            <Wrench size={14} />
            <span>Skills &amp; Technologies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
            My Technical Toolkit
          </h2>
          <p className="mt-3 text-secondary-text text-base max-w-2xl">
            Authentic view of the languages, foundations, emerging paradigms, and developer utilities I work with and study daily.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-64">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-text" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-card-bg border border-border-color rounded-xl text-primary-text placeholder-secondary-text focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat.id
                ? 'bg-accent text-[#0B0D10] font-semibold shadow-[0_2px_12px_var(--accent-glow)]'
                : 'bg-card-bg text-secondary-text hover:text-primary-text hover:bg-card-bg/80 border border-border-color'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
      >
        <AnimatePresence>
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="group p-5 rounded-xl bg-card-bg border border-border-color hover:border-accent/50 card-glow transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-secondary-bg border border-border-color group-hover:bg-accent/10 transition-colors">
                    {iconMap[skill.iconName] || <Code2 className="w-5 h-5 text-accent" />}
                  </div>
                  {getStatusBadge(skill.status)}
                </div>

                <h3 className="text-lg font-bold text-primary-text group-hover:text-accent transition-colors">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs text-secondary-text leading-relaxed">
                  {skill.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-color/60 flex items-center justify-between text-[11px] font-mono text-secondary-text/70">
                <span className="capitalize">{skill.category}</span>
                <span className="text-accent/80 font-medium">{skill.status}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* No Results Message */}
      {filteredSkills.length === 0 && (
        <div className="text-center py-12 bg-card-bg/40 rounded-2xl border border-dashed border-border-color">
          <p className="text-secondary-text text-sm">No skills found matching "{searchQuery}".</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="mt-3 text-xs text-accent hover:underline font-mono"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Authenticity notice note */}
      <div className="mt-8 text-center text-xs text-secondary-text font-mono">
        <span>* Skills labeled transparently as Foundational, Learning, or Exploring — no inflated percentages.</span>
      </div>
    </section>
  );
};

export default Skills;
