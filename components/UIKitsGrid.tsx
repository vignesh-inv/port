
import React, { useState } from 'react';
import { UI_KITS } from '../constants';
import { ShoppingCart, Smartphone, Home, Utensils, Briefcase, ExternalLink, Download } from 'lucide-react';

const categories = [
  { name: 'E-Commerce', icon: ShoppingCart },
  { name: 'Fintech', icon: Briefcase },
  { name: 'Real Estate', icon: Smartphone },
  { name: 'Food Delivery', icon: Utensils },
  { name: 'Home Services', icon: Home },
];

const UIKitsGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredKits = activeCategory 
    ? UI_KITS.filter(kit => kit.category === activeCategory)
    : UI_KITS;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">Flutter UI Kits</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Browse our collection of premium Flutter templates or explore by category:</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-20">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl border text-sm font-medium transition-all duration-300 transform
              ${activeCategory === cat.name 
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 scale-105 shadow-lg' 
                : 'bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-800'}
            `}
          >
            <cat.icon size={18} className={activeCategory === cat.name ? 'animate-bounce' : ''} />
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {filteredKits.map((kit) => (
          <div key={kit.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-900 mb-6 aspect-[4/3] shadow-sm group-hover:shadow-2xl transition-all duration-500">
              <img 
                src={kit.image} 
                alt={kit.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              
              <div className="absolute top-6 left-6 flex flex-wrap gap-2 transform group-hover:translate-y-1 transition-transform duration-500">
                {kit.features.map((feature, i) => (
                  <span key={i} className="px-3 py-1 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm rounded-full text-xs font-semibold shadow-sm">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-6 left-6 transform group-hover:-translate-y-1 transition-transform duration-500">
                <span className="px-4 py-1.5 bg-blue-500 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  {kit.screens}
                </span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-500 transition-colors duration-300 transform group-hover:translate-x-1">{kit.subtitle}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
              {kit.description}
            </p>

            <div className="flex items-center gap-6">
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-pink-500 hover:gap-3 transition-all duration-300">
                Download now <Download size={14} className="group-hover:animate-bounce" />
              </a>
              <a href="#" className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white hover:underline decoration-blue-500 underline-offset-4 transition-all">
                Live Demo <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UIKitsGrid;
