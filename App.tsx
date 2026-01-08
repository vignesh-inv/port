
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UIKitsGrid from './components/UIKitsGrid';
import ProjectSearch from './components/ProjectSearch';
import BlogList from './components/BlogList';
import AboutSection from './components/AboutSection';
import { Section } from './types';
import { Heart } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.HOME);
  // Initialize from system preference or local storage if possible
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
       const saved = localStorage.getItem('theme');
       if (saved) return saved === 'dark';
       return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const renderContent = () => {
    switch (activeSection) {
      case Section.HOME:
        return (
          <>
            <Hero />
            <UIKitsGrid />
            <section className="py-20 px-6 max-w-7xl mx-auto border-t border-zinc-100 dark:border-zinc-800">
               <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="reveal">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                      Transforming ideas into elegant, functional digital solutions.
                    </h2>
                  </div>
                  <div className="reveal">
                    <p className="text-xl text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
                      I'm a Full-Stack Software Developer living in Kabul, AF, and I focus on making digital experiences that are easy to use, enjoyable, and get the job done. I love tackling challenging problems and creating solutions that truly matter to people.
                    </p>
                    <button 
                      onClick={() => setActiveSection(Section.ABOUT)}
                      className="inline-flex items-center gap-2 text-lg font-bold hover:translate-x-3 hover:text-blue-500 transition-all duration-300 group px-6 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 active:scale-95"
                    >
                      About Me <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
               </div>
            </section>
          </>
        );
      case Section.UI_KITS:
        return <UIKitsGrid />;
      case Section.FLUTTER:
        return <ProjectSearch />;
      case Section.BLOG:
        return <BlogList />;
      case Section.ABOUT:
        return <AboutSection />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-500">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      
      <main className="animate-in fade-in duration-700">
        {renderContent()}
      </main>

      <footer className="py-20 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-zinc-400">
            <div className="flex items-center gap-1 group cursor-default">
              <span>© 2025 / Noor Mohammad Rahmani / Built with</span>
              <Heart size={14} className="text-red-500 fill-current animate-pulse group-hover:scale-150 transition-transform" />
              <span>React & Tailwind</span>
            </div>
            
            <div className="flex items-center gap-8">
              {['GitHub', 'Instagram', 'LinkedIn', 'Email'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="hover:text-zinc-900 dark:hover:text-white hover:-translate-y-1 hover:scale-110 transition-all duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
