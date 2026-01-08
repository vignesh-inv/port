
import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Search, Play, Code } from 'lucide-react';

const ProjectSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filters = ['All Projects', 'UI Designs', 'Animations', 'Login'];

  const filteredProjects = PROJECTS.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All Projects' || project.tags.includes(activeFilter.replace(' Designs', ''));
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Flutter 100 Days of Code</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Explore my Flutter journey with interactive UI designs, animations, and real-world applications.</p>
      </div>

      <div className="max-w-xl mx-auto mb-12 relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-blue-500 transition-colors">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search Flutter projects..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm hover:border-zinc-300 dark:hover:border-zinc-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${activeFilter === filter 
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 scale-105 shadow-md' 
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800'}
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="relative aspect-video overflow-hidden bg-zinc-100">
              <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                <button className="w-14 h-14 rounded-full bg-white text-zinc-900 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-300 shadow-xl">
                  <Play size={24} fill="currentColor" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-pink-500 px-2 py-0.5 rounded bg-pink-50 dark:bg-pink-900/10 group-hover:bg-pink-500 group-hover:text-white transition-colors duration-300">
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-lg font-bold mb-6 leading-tight group-hover:text-blue-500 transition-colors duration-300">
                {project.title} - Day {project.day} #shorts
              </h4>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-50 dark:border-zinc-800">
                <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all hover:translate-x-1">
                  View Code <Code size={14} />
                </button>
                <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all hover:translate-x-1">
                  Watch Video <Play size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="px-8 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-900 transition-all duration-500 transform hover:scale-105 shadow-sm active:scale-95">
          Load More Projects (104 remaining) →
        </button>
      </div>
    </section>
  );
};

export default ProjectSearch;
