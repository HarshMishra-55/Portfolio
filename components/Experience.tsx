
import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: 'Java Software Engineering Trainee',
      company: 'AccioJob',
      location: 'Delhi, India',
      duration: 'Aug 2024 – Nov 2025',
      description: [
        'Intensive training in full-stack web development with a focus on Java and Spring Boot ecosystem.',
        'Collaborated on real-world projects, implementing complex backend logic and database designs.',
        'Mastered core CS fundamentals including DSA, OOPs, and DBMS.',
        'Worked on building scalable REST APIs and connecting them with modern frontend frameworks.'
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
        <p className="text-slate-600 dark:text-slate-400">Where I've sharpened my skills</p>
      </div>

      <div className="relative border-l-2 border-primary-500/30 ml-4 md:ml-0">
        {experiences.map((exp, idx) => (
          <div key={idx} className="mb-12 ml-8 relative">
            <div className="absolute -left-12 top-0 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold dark:text-white">{exp.role}</h3>
                  <p className="text-primary-600 font-semibold text-lg">{exp.company}</p>
                </div>
                <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {exp.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {exp.location}
                  </span>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
