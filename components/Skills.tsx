
import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['Java', 'JavaScript', 'SQL', 'HTML/CSS']
    },
    {
      title: 'Backend',
      skills: ['Spring Boot', 'REST API', 'Spring Security', 'Maven', 'JDBC']
    },
    {
      title: 'Database',
      skills: ['MySQL', 'DBMS Architecture', 'PostgreSQL', 'Query Optimization']
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA', 'Visual Studio Code']
    },
    {
      title: 'Core Concepts',
      skills: ['OOPs', 'Data Structures', 'Algorithms', 'System Design', 'Operating Systems']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Stack</h2>
        <p className="text-slate-600 dark:text-slate-400">Tools and technologies I use to bring ideas to life</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <div 
            key={idx} 
            className="group p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-4 py-1.5 text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 group-hover:text-primary-600 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
