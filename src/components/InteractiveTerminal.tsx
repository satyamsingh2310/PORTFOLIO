import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, CornerDownLeft, RotateCcw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error';
  text: string;
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      text: 'SatyamOS Systems & AI Interactive Shell (v1.0.4)',
    },
    {
      id: 'init-2',
      type: 'system',
      text: 'Type "help" to view commands, or click quick actions below.',
    },
    {
      id: 'init-3',
      type: 'input',
      text: 'cat security-101/README.md',
    },
    {
      id: 'init-4',
      type: 'output',
      text: '# Security-101: Systems & Security Fundamentals\nExploring Linux permissions, user isolation, and threat modeling on GitHub.',
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    const newHistory: TerminalLine[] = [
      ...history,
      { id: Date.now() + '-in', type: 'input', text: cmd },
    ];

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      return;
    } else if (lower === 'help') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `Available Commands:
  help               - Show this manual
  whoami             - Display identity & college information
  skills             - View technical toolkit (Python, C++, Linux, Git)
  projects           - List current and active projects
  cat harvest.md     - Read HarvestHub SIH 2026 intelligence notes
  cat security.md    - Inspect Security-101 system permissions notes
  git status         - Inspect working directory & commit flow
  contact            - Show email & GitHub handle
  clear              - Clear terminal window`,
      });
    } else if (lower === 'whoami') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `Satyam Singh
Role: Computer Science & AI Student | Aspiring Software Engineer
Institution: Newton School of Technology (B.Tech in CS & AI)
Interests: Systems, AI, Problem Solving, Chess, Fitness`,
      });
    } else if (lower === 'skills') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `LANGUAGES:    Python (Learning), C++ (Learning)
FUNDAMENTALS: Control Flow, Functions, Computational Logic, DSA (Learning)
SYSTEMS/AI:   Computer Systems, Linux, Git/GitHub, AI & ML Foundations
STATUS:       Actively building daily without inflated percentages.`,
      });
    } else if (lower === 'projects') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `1. HarvestHub   - AI AgriTech market intelligence (SIH 2026 First Round Qualified)
2. Workout Today- Fitness Android application concept with visual cues
3. Security-101 - Systems & cybersecurity learning repository on GitHub`,
      });
    } else if (lower === 'cat harvest.md') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `[HarvestHub - SIH 2026 Team Project]
Objective: Solve agricultural price asymmetry for farmers & FPOs.
Core Features: Real-time price benchmarks, regional APMC market aggregation.
Hackathon Status: Verified First Round Qualified.`,
      });
    } else if (lower === 'cat security.md') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `[Security-101: Systems Learning Notes]
Concept: Linux permission masks (rwxr-xr-x = 755, rw------- = 600).
Principle: Least-privilege process execution and defense-in-depth fundamentals.
Repo: https://github.com/satyamsingh2310/Security-101`,
      });
    } else if (lower === 'git status') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `On branch main
Your branch is up to date with 'origin/main'.
Changes committed:
  - Clean modular architecture verified
  - Zero photo & zero resume restrictions enforced
nothing to commit, working tree clean`,
      });
    } else if (lower === 'contact') {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'output',
        text: `Email:  satyam23102007@gmail.com
GitHub: https://github.com/satyamsingh2310
Status: Open to meaningful tech discussions and collaborative projects.`,
      });
    } else {
      newHistory.push({
        id: Date.now() + '-out',
        type: 'error',
        text: `command not found: "${cmd}". Type "help" for a list of available commands.`,
      });
    }

    setHistory(newHistory);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    executeCommand(inputVal);
    setInputVal('');
  };

  const quickChips = [
    'help',
    'whoami',
    'skills',
    'cat harvest.md',
    'cat security.md',
    'git status',
    'clear',
  ];

  return (
    <div className="rounded-2xl bg-[#080B0F] border border-border-color/80 overflow-hidden shadow-2xl flex flex-col font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0F131A] border-b border-border-color/60 select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 text-secondary-text/80 text-[11px] font-semibold">
            satyam@nst-workstation: ~/system-ai
          </span>
        </div>
        <div className="flex items-center gap-2 text-secondary-text/60 text-[10px]">
          <span className="px-2 py-0.5 rounded bg-card-bg border border-border-color/40 text-accent">
            Interactive Shell
          </span>
        </div>
      </div>

      {/* Terminal Output Area */}
      <div className="p-4 sm:p-5 h-72 sm:h-80 overflow-y-auto space-y-2.5 scrollbar-thin">
        {history.map((line) => {
          if (line.type === 'system') {
            return (
              <div key={line.id} className="text-secondary-text/70 text-[11px]">
                {line.text}
              </div>
            );
          }
          if (line.type === 'input') {
            return (
              <div key={line.id} className="flex items-center gap-2 text-primary-text">
                <span className="text-emerald-400 font-bold">$</span>
                <span className="font-semibold text-accent">{line.text}</span>
              </div>
            );
          }
          if (line.type === 'error') {
            return (
              <div key={line.id} className="text-rose-400 pl-4 border-l border-rose-500/40">
                {line.text}
              </div>
            );
          }
          return (
            <pre
              key={line.id}
              className="text-secondary-text pl-4 border-l border-border-color/60 whitespace-pre-wrap font-mono text-[11px] leading-relaxed"
            >
              {line.text}
            </pre>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Quick Command Chips */}
      <div className="px-4 py-2 bg-[#0C1016] border-t border-border-color/40 flex items-center gap-1.5 overflow-x-auto text-[10px]">
        <span className="text-secondary-text/60 shrink-0">Quick run:</span>
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => executeCommand(chip)}
            className="px-2 py-0.5 rounded bg-card-bg/80 hover:bg-accent/20 hover:text-accent border border-border-color/60 text-secondary-text transition-colors whitespace-nowrap"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Command Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center px-4 py-2.5 bg-[#0A0D12] border-t border-border-color/60 gap-2"
      >
        <span className="text-emerald-400 font-bold text-sm">$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type a command (e.g. 'help', 'skills', 'projects')..."
          className="w-full bg-transparent text-primary-text placeholder-secondary-text/50 focus:outline-none text-xs font-mono"
        />
        <button
          type="submit"
          className="p-1.5 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent transition-colors"
          aria-label="Send command"
        >
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
};

export default InteractiveTerminal;
