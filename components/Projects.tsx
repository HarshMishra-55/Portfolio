
import React from 'react';
import { ExternalLink, Github, Code, Layout } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Library Management System',
      description: 'A robust Java console application utilizing Object-Oriented principles and JDBC for database connectivity. Managed books, members, and transactions with data persistence.',
      tech: ['Java', 'MySQL', 'JDBC', 'OOPs'],
      github: 'https://github.com/HarshMishra-55',
      icon: <Code className="w-6 h-6" />
    },
    {
      title: 'Hospital Management System',
      description: 'Full-stack application designed to streamline patient records and appointment scheduling. Features include RESTful endpoints for CRUD operations and a responsive UI.',
      tech: ['Spring Boot', 'React', 'MySQL', 'REST API'],
      github: 'https://github.com/HarshMishra-55',
      icon: <Layout className="w-6 h-6" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div 
            key={idx} 
            className="group flex flex-col bg-slate-50 dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="p-8">
              <div className="w-14 h-14 mb-6 bg-primary-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                {project.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 dark:text-white">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs font-semibold bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 border border-slate-200 dark:border-slate-700 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-primary-600 dark:hover:bg-primary-500 dark:hover:text-white transition-all"
                >
                  <Github className="w-5 h-5" />
                  View Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a 
          href="https://github.com/HarshMishra-55" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:underline"
        >
          See more on GitHub <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default Projects;
