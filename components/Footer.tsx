
import React from 'react';
import { Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="transition-colors duration-1000 dark:bg-[#050505] bg-slate-100 dark:border-t dark:border-white/5 border-t border-slate-200 py-24 px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-3xl font-anton mb-8 uppercase dark:text-white text-slate-900 tracking-widest">{PERSONAL_INFO.name}</h3>
          <p className="dark:text-gray-400 text-black max-w-xs leading-relaxed font-light">
            Advancing the vision of a resilient, prosperous, and globally connected Nagaland through strategic governance.
          </p>
        </div>
        
        <div className="md:text-right">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-600 mb-8">Connect</h4>
          <div className="flex space-x-8 md:justify-end">
            <a href="#" className="dark:text-gray-400 text-black dark:hover:text-white hover:text-blue-600 transition-all hover:scale-110"><Twitter size={20} /></a>
            <a href="#" className="dark:text-gray-400 text-black dark:hover:text-white hover:text-blue-600 transition-all hover:scale-110"><Instagram size={20} /></a>
            <a href="#" className="dark:text-gray-400 text-black dark:hover:text-white hover:text-blue-600 transition-all hover:scale-110"><Linkedin size={20} /></a>
            <a href="#" className="dark:text-gray-400 text-black dark:hover:text-white hover:text-blue-600 transition-all hover:scale-110"><Mail size={20} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto mt-24 pt-10 border-t dark:border-white/5 border-slate-300 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-[10px] dark:text-gray-600 text-slate-900 uppercase tracking-[0.3em] font-bold">
        <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
        <div className="flex space-x-12">
          <a href="#" className="dark:hover:text-white hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="dark:hover:text-white hover:text-black transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
