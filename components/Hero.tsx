
import React from 'react';
import { ChevronRight, Github, Mail, ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-4xl mx-auto px-4 text-center z-10">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-primary-600 uppercase bg-primary-50 dark:bg-primary-900/30 rounded-full">
          Available for new opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500">Harsh Mishra</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-8 font-light">
          Java Developer | Backend & Full-Stack Enthusiast
        </p>
        <p className="text-lg text-slate-500 dark:text-slate-500 mb-10 max-w-2xl mx-auto">
          Crafting scalable backend solutions and building seamless user experiences with Java, Spring Boot, and modern web technologies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('projects')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-lg shadow-primary-500/20 transition-all transform hover:-translate-y-1"
          >
            View Projects <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all transform hover:-translate-y-1"
          >
            Contact Me <Mail className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <a
            href="https://github.com/HarshMishra-55"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="mailto:hm667441@gmail.com"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-slate-400 w-6 h-6 cursor-pointer" onClick={() => scrollTo('about')} />
      </div>
    </div>
  );
};

export default Hero;
