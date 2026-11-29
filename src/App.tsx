import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import SystemAI from './components/SystemAI';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary-bg text-primary-text selection:bg-accent/30 selection:text-primary-text transition-colors duration-300 relative">
      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex flex-col">
        <Hero />
        <About />
        <Skills />
        <SystemAI />
        <Projects />
        <Education />
        <Achievements />
        <GithubSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
