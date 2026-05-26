
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('identity');
    const subject = formData.get('subject');
    const narrative = formData.get('narrative');
    
    // Construct pre-filled email
    const mailtoUrl = `mailto:contact@abumetha.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(`From: ${name}\n\nMessage:\n${narrative}`)}`;
    
    // Trigger mail client
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const contactItems = [
    { 
      label: "Official Email", 
      value: "contact@abumetha.com", 
      icon: <Mail size={18}/>,
      href: "mailto:contact@abumetha.com"
    },
    { 
      label: "Address", 
      value: "CM Secretariat, Kohima, Nagaland", 
      icon: <MapPin size={18}/>,
      href: "https://maps.app.goo.gl/VXfBJ5xWMh922oqe6"
    }
  ];

  return (
    <div className="dark:bg-black bg-slate-50 pt-24 md:pt-32 pb-16 md:pb-20 px-8 min-h-screen transition-colors duration-1000">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-blue-600 mb-6 block">Connect</span>
            <h1 className="text-4xl md:text-8xl font-anton dark:text-white text-slate-900 mb-6 md:mb-8 leading-none uppercase">
              Get in <br/><span className="dark:text-white/30 text-slate-300">Touch.</span>
            </h1>
            <p className="text-lg dark:text-gray-500 text-black font-light leading-relaxed mb-8 md:mb-12 max-w-md">
              Facilitating communication for governmental collaboration, regional development, and official media engagements.
            </p>

            <div className="space-y-4">
              {contactItems.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href}
                  target={item.href.startsWith('http') ? "_blank" : undefined}
                  rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  className="group flex items-center p-6 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] hover:border-blue-500/20 transition-all duration-500 cursor-pointer block no-underline shadow-sm hover:shadow-xl"
                >
                  <div className="w-10 h-10 dark:bg-white/5 bg-slate-100 rounded-2xl flex items-center justify-center mr-6 dark:text-gray-400 text-black group-hover:text-blue-600 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest dark:text-gray-600 text-black mb-0.5">{item.label}</p>
                    <p className="dark:text-white text-slate-900 font-medium tracking-tight uppercase font-anton text-sm">{item.value}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={14} className="text-blue-600" />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 dark:bg-[#050505] bg-white border dark:border-white/10 border-slate-200 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl dark:shadow-none"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 md:py-12 flex flex-col items-center"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-8 border border-emerald-500/20">
                    <CheckCircle2 size={36} strokeWidth={1} />
                  </div>
                  <h3 className="text-3xl font-anton dark:text-white text-slate-900 mb-4 uppercase">Transmission Received.</h3>
                  <p className="dark:text-gray-500 text-black max-w-xs mx-auto text-sm leading-relaxed font-light">Our protocol team will process your inquiry and reach out within 48 business hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-[9px] font-bold uppercase tracking-[0.4em] dark:text-white/40 text-black hover:dark:text-white hover:text-slate-900 transition-colors">Return to Form</button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 md:space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-3">
                      <label className="text-[9px] font-bold uppercase tracking-[0.4em] dark:text-gray-600 text-black px-1">Identity</label>
                      <input name="identity" required type="text" className="w-full bg-transparent border-b dark:border-white/10 border-slate-300 py-3 focus:outline-none focus:border-blue-600 transition-colors dark:text-white text-slate-900 text-base placeholder:dark:text-gray-800 placeholder:text-slate-300" placeholder="Your Name" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] font-bold uppercase tracking-[0.4em] dark:text-gray-600 text-black px-1">Email</label>
                      <input name="email" required type="email" className="w-full bg-transparent border-b dark:border-white/10 border-slate-300 py-3 focus:outline-none focus:border-blue-600 transition-colors dark:text-white text-slate-900 text-base placeholder:dark:text-gray-800 placeholder:text-slate-300" placeholder="email@address.com" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[9px] font-bold uppercase tracking-[0.4em] dark:text-gray-600 text-black px-1">Subject of Dialogue</label>
                    <input name="subject" required type="text" className="w-full bg-transparent border-b dark:border-white/10 border-slate-300 py-3 focus:outline-none focus:border-blue-600 transition-colors dark:text-white text-slate-900 text-base placeholder:dark:text-gray-800 placeholder:text-slate-300" placeholder="e.g. Policy Discussion / Media" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[9px] font-bold uppercase tracking-[0.4em] dark:text-gray-600 text-black px-1">Narrative</label>
                    <textarea name="narrative" required rows={3} className="w-full bg-transparent border-b dark:border-white/10 border-slate-300 py-3 focus:outline-none focus:border-blue-600 transition-colors resize-none dark:text-white text-slate-900 text-base placeholder:dark:text-gray-800 placeholder:text-slate-300" placeholder="Details of your request..."></textarea>
                  </div>
                  
                  <div className="pt-4">
                    <button type="submit" className="group relative w-full md:w-max md:px-12 dark:bg-white bg-slate-900 dark:text-black text-white py-4 rounded-full font-bold text-[10px] uppercase tracking-[0.5em] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center overflow-hidden shadow-2xl">
                      <span className="relative z-10">Dispatch Protocol</span>
                      <span className="relative z-10 ml-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                         <Send size={14} />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-white to-purple-400 translate-x-full group-hover:translate-x-0 transition-transform duration-1000 opacity-20" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
