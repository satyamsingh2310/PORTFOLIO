import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight, Search, Command } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import CommandPalette from './CommandPalette';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'sai', label: 'S&Ai' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global keyboard shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: id === 'home' ? 0 : offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hasScrolled
            ? 'bg-primary-bg/85 backdrop-blur-md border-b border-border-color shadow-sm'
            : 'bg-primary-bg/50 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Monogram Logo */}
          <button
            onClick={() => scrollTo('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
            aria-label="Satyam Singh Home"
          >
            <div className="relative w-9 h-9 rounded-lg bg-card-bg border border-border-color flex items-center justify-center font-bold text-accent group-hover:border-accent group-hover:shadow-[0_0_12px_var(--accent-glow)] transition-all duration-300">
              <span className="font-mono tracking-tighter text-sm font-extrabold">
                {PORTFOLIO_DATA.personal.monogram}
              </span>
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-primary-text leading-tight group-hover:text-accent transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </p>
              <p className="text-[11px] text-secondary-text font-mono">
                CS &amp; AI Student
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                    isActive
                      ? 'text-accent bg-accent/10 font-semibold'
                      : 'text-secondary-text hover:text-primary-text hover:bg-card-bg/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-accent rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions (Cmd+K, Theme Toggle & Mobile Menu) */}
          <div className="flex items-center gap-2">
            {/* Quick Command Palette Button */}
            <button
              onClick={() => setIsCommandOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-secondary-text hover:text-primary-text bg-card-bg/80 hover:bg-card-bg border border-border-color rounded-lg transition-colors"
              title="Quick Search & Actions (⌘K)"
            >
              <Search size={13} className="text-accent" />
              <span className="hidden md:inline">Quick Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-secondary-bg border border-border-color text-secondary-text font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-secondary-text hover:text-primary-text hover:bg-card-bg border border-border-color/60 hover:border-border-color transition-all duration-200"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun size={18} className="text-amber-300 hover:rotate-45 transition-transform duration-300" />
              ) : (
                <Moon size={18} className="text-indigo-600 hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>

            {/* GitHub Quick Link in Nav */}
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono font-medium text-secondary-text hover:text-primary-text hover:bg-card-bg rounded-md border border-border-color/60 transition-colors"
              title="GitHub Profile"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-secondary-text hover:text-primary-text hover:bg-card-bg border border-border-color"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-primary-bg/95 backdrop-blur-xl border-b border-border-color px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
            {/* Mobile Command Palette trigger */}
            <div className="mb-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCommandOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono bg-card-bg border border-border-color rounded-xl text-secondary-text"
              >
                <div className="flex items-center gap-2">
                  <Search size={14} className="text-accent" />
                  <span>Search commands &amp; sections...</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary-bg text-secondary-text">
                  ⌘K
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${
                      isActive
                        ? 'bg-accent/15 text-accent font-semibold border border-accent/20'
                        : 'text-secondary-text hover:text-primary-text hover:bg-card-bg'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-border-color flex items-center justify-between">
              <span className="text-xs text-secondary-text font-mono">
                Satyam Singh • Portfolio
              </span>
              <a
                href={PORTFOLIO_DATA.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-accent font-medium hover:underline"
              >
                github.com/satyamsingh2310
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Global Command Palette Dialog */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
      />
    </>
  );
};

export default Navbar;
