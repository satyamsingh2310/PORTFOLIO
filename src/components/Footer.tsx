import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="border-t border-border-color bg-card-bg/50 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Info */}
        <div className="text-center md:text-left space-y-1.5">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-card-bg border border-border-color flex items-center justify-center font-mono font-bold text-accent text-xs">
              {PORTFOLIO_DATA.personal.monogram}
            </div>
            <h4 className="text-base font-bold text-primary-text">
              {PORTFOLIO_DATA.personal.name}
            </h4>
          </div>
          <p className="text-xs text-secondary-text font-mono">
            {PORTFOLIO_DATA.personal.fullTitle}
          </p>
          <p className="text-xs text-secondary-text/80 italic pt-1">
            "Designed with curiosity. Built with code."
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex items-center gap-4 text-secondary-text">
          <a
            href={PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-card-bg border border-border-color hover:border-accent hover:text-accent transition-colors"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={PORTFOLIO_DATA.personal.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-card-bg border border-border-color hover:border-accent hover:text-accent transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="p-2.5 rounded-xl bg-card-bg border border-border-color hover:border-accent hover:text-accent transition-colors"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right: Copyright & Back-to-Top */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-xs font-mono text-secondary-text">
          <span>&copy; {currentYear} Satyam Singh. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card-bg border border-border-color hover:border-accent hover:text-accent transition-colors"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
