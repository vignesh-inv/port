
import React from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-40 pb-20 hero-gradient">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 text-pink-500 text-sm font-medium border border-pink-100 mb-8 dark:bg-pink-900/10 dark:border-pink-500/20 hover:scale-105 transition-transform cursor-default">
          <span>Recent project:</span>
          <span className="font-bold">CarZone 🚀</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8">
          Turning design concepts into functional builds
        </h1>
        
        <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-12">
          I design for difference—prioritizing clarity, delight, and genuine user connection.
        </p>

        <div className="flex items-center justify-center gap-6 mb-20">
          {[
            { icon: Github, href: "#" },
            { icon: Instagram, href: "#" },
            { icon: Linkedin, href: "#" },
            { icon: Mail, href: "#" }
          ].map((social, i) => (
            <a 
              key={social.href + i}
              href={social.href}
              className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:scale-125 hover:-translate-y-1"
            >
              <social.icon size={24} />
            </a>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-center shadow-sm hover:shadow-md hover:border-zinc-200 dark:hover:border-zinc-700 transition-all duration-300">
            <span className="block text-2xl font-bold text-zinc-900 dark:text-white mb-1">36k+</span>
            <span className="text-sm text-zinc-500 uppercase tracking-widest">YouTube Subscribers</span>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-center shadow-sm hover:shadow-md hover:border-zinc-200 dark:hover:border-zinc-700 transition-all duration-300">
            <span className="block text-2xl font-bold text-zinc-900 dark:text-white mb-1">40+</span>
            <span className="text-sm text-zinc-500 uppercase tracking-widest">Downloads</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
