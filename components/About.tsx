
import React from 'react';
import { User, Code2, Database, Rocket } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            I am a passionate <span className="text-primary-600 font-semibold">Java Developer</span> based in Delhi, India. 
            My journey in software development began with a deep curiosity about how large-scale systems function behind the scenes.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            With a strong foundation in <span className="font-semibold text-slate-900 dark:text-slate-100">Java, Spring Boot, and RESTful APIs</span>, 
            I focus on writing clean, maintainable, and efficient code. I enjoy tackling complex backend challenges and translating 
            business requirements into technical solutions.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Beyond coding, I'm constantly learning new technologies and best practices in full-stack development to build complete 
            products that solve real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code2 className="text-primary-600 w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Backend</h3>
            <p className="text-sm text-slate-500">Robust Java Architectures</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Database className="text-blue-600 w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Database</h3>
            <p className="text-sm text-slate-500">Optimized MySQL Designs</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Rocket className="text-indigo-600 w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Performance</h3>
            <p className="text-sm text-slate-500">Efficient DSA & OOP</p>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-teal-600 w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Collaborative</h3>
            <p className="text-sm text-slate-500">Agile Team Player</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
