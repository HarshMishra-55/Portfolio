
import React, { useState } from 'react';
import { Mail, Github, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-slate-600 dark:text-slate-400">Have a question or want to work together?</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="space-y-8">
          <div className="flex items-start gap-6 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail className="text-primary-600 w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Email Me</h4>
              <a href="mailto:hm667441@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">
                hm667441@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
              <Github className="text-slate-900 dark:text-white w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Github</h4>
              <a href="https://github.com/HarshMishra-55" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">
                HarshMishra-55
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Name</label>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Name"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Email</label>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="xyz@example.com"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Message</label>
              <textarea
                required
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
              ></textarea>
            </div>
            <button
              disabled={status !== 'idle'}
              type="submit"
              className={`w-full flex items-center justify-center gap-2 px-8 py-4 text-white font-bold rounded-xl transition-all ${
                status === 'success' ? 'bg-green-500' : 'bg-primary-600 hover:bg-primary-700'
              } disabled:opacity-70`}
            >
              {status === 'idle' && <><Send className="w-5 h-5" /> Send Message</>}
              {status === 'sending' && <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>}
              {status === 'success' && <><CheckCircle className="w-5 h-5" /> Message Sent!</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
