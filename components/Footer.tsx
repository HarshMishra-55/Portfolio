
import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Harsh Mishra &copy; {currentYear}
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Java Developer | Delhi, India
        </p>
      </div>
    </footer>
  );
};

export default Footer;
