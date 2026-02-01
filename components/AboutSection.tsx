
import React from 'react';
import { Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { url } from 'inspector';

const AboutSection: React.FC = () => {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start">
        <div className="sticky top-32">
          <div className="rounded-3xl overflow-hidden mb-8 border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-shadow duration-500">
            <img src="https://picsum.photos/seed/noor/600/800" alt="Noor Mohammad Rahmani" className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                <MapPin size={20} />
              </div>
              <div>
                <span className="block text-xs text-zinc-400">Location</span>
                <span className="font-bold">Tamil Nadu, India</span>
              </div>
            </div>
{/* 
            <div className="flex items-center gap-2 p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800">
               <button className="flex-1 py-2 bg-white dark:bg-zinc-700 rounded-lg text-sm font-bold shadow-sm hover:scale-[1.02] active:scale-95 transition-all">English</button> 
              <button className="flex-1 py-2 text-sm text-zinc-500 font-medium hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Dari</button> 
            </div> */}
          </div>
        </div>

        <div>
          <h2 className="text-5xl font-extrabold mb-2">Vignesh k</h2>
          <p className="text-2xl text-zinc-500 dark:text-zinc-400 font-medium mb-12">Software Engineer</p>

          <div className="flex flex-wrap gap-4 mb-16">
            {[
              { icon: Github, label: 'GitHub',url:'https://github.com/vignesh-inv' },
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Mail, label: 'Email' },
            ].map(social => (
              <button key={social.label} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-100 dark:border-zinc-800 text-sm font-bold hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-900 hover:scale-105 active:scale-95 transition-all duration-300">
                <social.icon size={16} />
                {social.label}
              </button>
            ))}
          </div>

          <div className="prose prose-zinc dark:prose-invert max-w-none text-lg text-zinc-600 dark:text-zinc-400 mb-20 leading-relaxed">
            <p>
              I'm Vignesh, a programmer who enjoys the creative process of turning challenges into opportunities. My work is fueled by a passion for innovation and a dedication to mastering new tools and techniques.
            </p>
            <p>
              I've been fortunate to contribute to an array of projects, from crafting efficient web applications to engineering enterprise-grade solutions. Still, mobile development remains my favorite canvas. Flutter lets me design apps that are as functional as they are engaging, delivering flawless user journeys.
            </p>
          </div>

          <div className="space-y-20">
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                Work Experience
              </h3>
              <div className="space-y-12">
                {[
                  {
                    company: 'QR Solutions (India) Pty Ltd.',
                    role: 'Software Engineer',
                    period: '2025 - Present',
                    description: 'Implemented and maintained API integrations in Java, supporting backend services and collaborating with the development team.'
                  },
                  /* {
                    company: 'YouTube',
                    role: 'Flutter Content Creator',
                    period: '2019 - Present',
                    description: 'Created and published regular videos on YouTube covering a wide range of mobile development topics, with a focus on Flutter.'
                  } */
                ].map((job, i) => (
                  <div key={i} className="relative pl-8 border-l-2 border-zinc-100 dark:border-zinc-800 group cursor-default">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-zinc-900 group-hover:scale-150 transition-transform duration-300" />
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xl font-bold group-hover:text-blue-500 transition-colors">{job.company}</h4>
                      <span className="text-sm font-medium text-zinc-400">{job.period}</span>
                    </div>
                    <p className="text-blue-500 font-bold mb-4">{job.role}</p>
                    <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">{job.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-8">Technical Skills</h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { title: 'Mobile App Development', skills: 'Proficient in developing cross-platform mobile applications using Flutter and Dart, ensuring consistent user experience across iOS and Android.' },
                  { title: 'Web Development', skills: 'Skilled in building dynamic and responsive web applications using Laravel, Django, Go, and Next.js.' },
                  { title: 'DevOps & Deployment', skills: 'Experienced in implementing CI/CD pipelines, containerization with Docker, and cloud infrastructure management.' },
                  { title: 'Api integration', skills: 'Developed and maintained API integrations using Java, supporting backend services and ensuring smooth data exchange between systems..' }
                ].map((skill, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <h4 className="text-lg font-bold mb-4">{skill.title}</h4>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{skill.skills}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
