import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Command,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  Check,
  Github,
  Mail,
  FolderKanban,
  Wrench,
  GraduationCap,
  Trophy,
  Terminal,
  Compass,
  X
} from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: 'Navigation' | 'Actions';
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isDark, toggleTheme } = useTheme();

  const scrollTo = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: id === 'home' ? 0 : elementPosition - navOffset,
        behavior: 'smooth',
      });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      onClose();
    }, 1200);
  };

  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to Home / Hero',
      category: 'Navigation',
      icon: <Compass size={16} className="text-accent" />,
      action: () => scrollTo('home'),
    },
    {
      id: 'nav-about',
      title: 'Go to About Me (Bento Cards)',
      category: 'Navigation',
      icon: <Compass size={16} className="text-accent" />,
      action: () => scrollTo('about'),
    },
    {
      id: 'nav-skills',
      title: 'Go to Technical Toolkit',
      category: 'Navigation',
      icon: <Wrench size={16} className="text-indigo-400" />,
      action: () => scrollTo('skills'),
    },
    {
      id: 'nav-sai',
      title: 'Go to System & AI (Security-101)',
      category: 'Navigation',
      icon: <Terminal size={16} className="text-emerald-400" />,
      action: () => scrollTo('sai'),
    },
    {
      id: 'nav-projects',
      title: 'Go to Selected Projects',
      category: 'Navigation',
      icon: <FolderKanban size={16} className="text-sky-400" />,
      action: () => scrollTo('projects'),
    },
    {
      id: 'nav-education',
      title: 'Go to Academic Journey',
      category: 'Navigation',
      icon: <GraduationCap size={16} className="text-purple-400" />,
      action: () => scrollTo('education'),
    },
    {
      id: 'nav-achievements',
      title: 'Go to Achievements (SIH 2026)',
      category: 'Navigation',
      icon: <Trophy size={16} className="text-amber-400" />,
      action: () => scrollTo('achievements'),
    },
    {
      id: 'nav-contact',
      title: 'Go to Contact Form',
      category: 'Navigation',
      icon: <Mail size={16} className="text-rose-400" />,
      action: () => scrollTo('contact'),
    },

    // Actions
    {
      id: 'act-theme',
      title: isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme',
      category: 'Actions',
      icon: isDark ? <Sun size={16} className="text-amber-300" /> : <Moon size={16} className="text-indigo-500" />,
      action: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      id: 'act-copy-email',
      title: copiedEmail ? 'Copied Email Address!' : 'Copy Email Address (satyam23102007@gmail.com)',
      category: 'Actions',
      icon: copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} className="text-secondary-text" />,
      action: copyEmail,
    },
    {
      id: 'act-github',
      title: 'Open GitHub Profile (satyamsingh2310)',
      category: 'Actions',
      icon: <Github size={16} className="text-primary-text" />,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.githubUrl, '_blank');
        onClose();
      },
    },
    {
      id: 'act-security-repo',
      title: 'Open Security-101 Repository on GitHub',
      category: 'Actions',
      icon: <Terminal size={16} className="text-accent" />,
      action: () => {
        window.open(PORTFOLIO_DATA.systemAI.featuredRepo.url, '_blank');
        onClose();
      },
    },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // Controlled by parent
      } else if (isOpen) {
        if (e.key === 'Escape') {
          onClose();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(filtered.length, 1));
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (filtered[selectedIndex]) {
            filtered[selectedIndex].action();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />

        {/* Command Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.15 }}
          className="relative w-full max-w-xl bg-card-bg border border-border-color rounded-2xl shadow-2xl overflow-hidden z-10"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 border-b border-border-color/80">
            <Search size={18} className="text-secondary-text shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Type a command or search sections..."
              className="w-full px-3 py-4 text-sm bg-transparent text-primary-text placeholder-secondary-text focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-md text-secondary-text hover:text-primary-text"
              aria-label="Close command palette"
            >
              <X size={16} />
            </button>
          </div>

          {/* List of Commands */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length > 0 ? (
              filtered.map((cmd, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={cmd.id}
                    onClick={() => cmd.action()}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-accent/15 text-primary-text border border-accent/30'
                        : 'text-secondary-text hover:bg-secondary-bg hover:text-primary-text'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-secondary-bg border border-border-color/60 text-primary-text">
                        {cmd.icon}
                      </div>
                      <span className="font-medium text-xs sm:text-sm">{cmd.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-secondary-text/60">
                      {cmd.category}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs font-mono text-secondary-text">
                No commands matching "{query}".
              </div>
            )}
          </div>

          {/* Footer Guide */}
          <div className="px-4 py-2.5 bg-secondary-bg/60 border-t border-border-color/60 flex items-center justify-between text-[11px] font-mono text-secondary-text/70">
            <div className="flex items-center gap-3">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
              <span>esc to close</span>
            </div>
            <span className="text-accent font-semibold">Satyam Singh Portfolio</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
