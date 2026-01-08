
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const BlogList: React.FC = () => {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl font-bold mb-6">Flutter Development Blog | Tutorials, Tips & Best Practices</h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Expert insights on Flutter development, UI kits, mobile app design, and coding tutorials. Learn Flutter best practices from Noor Mohammad Rahmani's experience building production apps.
        </p>
      </div>

      <div className="space-y-16">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-4">
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-zinc-300" />
              <span>{post.readTime}</span>
            </div>
            <h3 className="text-3xl font-bold mb-4 group-hover:text-blue-500 transition-colors duration-300 leading-tight transform group-hover:translate-x-1">
              {post.title}
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-lg leading-relaxed group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors duration-300">
              {post.excerpt}
            </p>
            <button className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white group-hover:translate-x-2 group-hover:text-blue-500 transition-all duration-300">
              Read Article <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogList;
