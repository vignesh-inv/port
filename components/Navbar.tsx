
import React from 'react';
import { Section } from '../types';
import { Home, Grid, Zap, Book, User, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, isDarkMode, toggleDarkMode }) => {
  const navItems = [
    { id: Section.HOME, icon: Home, label: 'Home' },
    { id: Section.UI_KITS, icon: Grid, label: 'UI-Kits' },
    { id: Section.FLUTTER, icon: Zap, label: 'Flutter' },
    { id: Section.BLOG, icon: Book, label: 'Blog' },
    { id: Section.ABOUT, icon: User, label: 'About' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass-nav rounded-2xl px-2 py-1.5 flex items-center gap-1 shadow-2xl border border-white/20 dark:border-white/5 transform hover:scale-[1.02] transition-transform duration-500">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden group
              ${activeSection === item.id 
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg' 
                : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/50 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/50'}
            `}
          >
            <item.icon size={18} className={`transition-transform duration-300 ${activeSection === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
        <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-800 mx-1" />
        <button
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-all duration-500 transform hover:rotate-12 active:scale-90"
        >
          {isDarkMode ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-blue-500" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
