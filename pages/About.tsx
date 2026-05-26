
import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, ACHIEVEMENTS } from '../constants';
import { Award, Target, BookOpen, Quote, Shield, History, Map } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="dark:bg-black bg-slate-50 pt-24 md:pt-32 pb-16 md:pb-20 px-8 transition-colors duration-1000">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="lg:col-span-8"
          >
            <span className="text-xs font-bold uppercase tracking-[0.5em] text-blue-600 mb-6 md:mb-8 block">Full Narrative</span>
            <h1 className="text-4xl md:text-8xl font-anton dark:text-white text-slate-900 leading-none mb-10 md:mb-12 uppercase">
              The Path of <br/><span className="dark:text-white/30 text-slate-900 font-light">Service.</span>
            </h1>
            
            <div className="space-y-12 md:space-y-16">
              {/* History Section */}
              <div className="group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-10 h-10 dark:bg-white/5 bg-slate-200 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <History size={18} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] dark:text-white/50 text-black group-hover:dark:text-white group-hover:text-slate-900 transition-colors">The Formative Years</h3>
                </div>
                <p className="text-xl md:text-2xl dark:text-gray-400 text-black font-light leading-relaxed border-l dark:border-white/10 border-slate-300 pl-6 md:pl-8">
                  {PERSONAL_INFO.bioFull.history}
                </p>
              </div>

              {/* Journey Section */}
              <div className="group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-10 h-10 dark:bg-white/5 bg-slate-200 rounded-full flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Map size={18} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] dark:text-white/50 text-black group-hover:dark:text-white group-hover:text-slate-900 transition-colors">A Journalistic Catalyst</h3>
                </div>
                <p className="text-xl md:text-2xl dark:text-gray-400 text-black font-light leading-relaxed border-l dark:border-white/10 border-slate-300 pl-6 md:pl-8">
                  {PERSONAL_INFO.bioFull.journey}
                </p>
              </div>

              {/* Struggles Section */}
              <div className="group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-10 h-10 dark:bg-white/5 bg-slate-200 rounded-full flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-all">
                    <Shield size={18} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] dark:text-white/50 text-black group-hover:dark:text-white group-hover:text-slate-900 transition-colors">Navigating Constraints</h3>
                </div>
                <p className="text-xl md:text-2xl dark:text-gray-400 text-black font-light leading-relaxed border-l dark:border-white/10 border-slate-300 pl-6 md:pl-8">
                  {PERSONAL_INFO.bioFull.struggles}
                </p>
              </div>

              {/* Final Path */}
              <div className="group">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-10 h-10 dark:bg-white/5 bg-slate-200 rounded-full flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all">
                    <Target size={18} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] dark:text-white/50 text-black group-hover:dark:text-white group-hover:text-slate-900 transition-colors">Strategic Evolution</h3>
                </div>
                <p className="text-xl md:text-2xl dark:text-white text-slate-900 font-light leading-relaxed border-l-4 border-blue-500 pl-6 md:pl-8 dark:bg-blue-500/5 bg-blue-100 py-6 md:py-8 rounded-r-3xl">
                  {PERSONAL_INFO.bioFull.visionaryPath}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-32 p-10 md:p-12 dark:bg-white/5 bg-white border dark:border-white/10 border-slate-200 rounded-[2.5rem] md:rounded-[3rem] shadow-xl md:shadow-none">
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-6">Profile Insight</p>
              <p className="dark:text-white text-slate-900 text-lg font-light leading-relaxed">
                "Governance is the art of balancing historical integrity with future aspirations. We serve as the architects of this transition."
              </p>
              <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t dark:border-white/5 border-slate-200">
                <p className="dark:text-white text-slate-900 font-anton text-xl uppercase tracking-tighter">Abu Metha</p>
                <p className="text-[10px] uppercase tracking-widest text-black font-bold">Strategic Advisor</p>
              </div>
            </div>
          </motion.div>
        </div>

        <section className="mb-20 md:mb-24">
          <div className="flex items-center space-x-6 mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-anton dark:text-white text-slate-900 uppercase">Experience Focus</h2>
            <div className="h-px flex-1 dark:bg-white/10 bg-slate-300"></div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            {[
              { 
                icon: <BookOpen size={24} className="text-blue-600"/>, 
                title: "Journalistic Roots", 
                desc: "Foundation in truth-seeking and public reporting that shaped a transparent approach to governance." 
              },
              { 
                icon: <Target size={24} className="text-emerald-600"/>, 
                title: "Policy Strategist", 
                desc: "Drafting state-level frameworks that balance tribal heritage with industrial modernization." 
              },
              { 
                icon: <Award size={24} className="text-amber-600"/>, 
                title: "Sports Statesman", 
                desc: "Placing Nagaland on the global athletics map through world-class events and talent development." 
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-5 md:p-10 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2rem] md:rounded-[2.5rem] hover:border-blue-500/20 transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                <div className="mb-6 md:mb-8 w-12 h-12 md:w-14 md:h-14 dark:bg-white/5 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:dark:bg-white group-hover:bg-slate-900 group-hover:dark:text-black group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h3 className="text-lg md:text-xl font-anton mb-3 md:mb-4 dark:text-white text-slate-900 uppercase tracking-widest">{item.title}</h3>
                <p className="dark:text-gray-500 text-black leading-relaxed text-xs md:text-sm group-hover:dark:text-gray-300 group-hover:text-slate-700 transition-colors">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="dark:bg-white bg-slate-900 dark:text-black text-white py-10 md:py-16 px-6 md:px-12 rounded-[2.5rem] md:rounded-[3rem] relative overflow-hidden shadow-2xl max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
            <Quote size={80} />
          </div>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-anton mb-8 md:mb-10 text-center leading-tight uppercase tracking-tight">Recognition of Excellence</h2>
            <div className="space-y-6">
              {ACHIEVEMENTS.map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-baseline border-b dark:border-black/5 border-white/10 pb-6 group cursor-default">
                  <span className="text-2xl md:text-3xl font-anton opacity-50 group-hover:opacity-100 transition-opacity mb-1 md:mb-0 md:mr-8 shrink-0">
                    {item.year}
                  </span>
                  <div>
                    <h4 className="text-sm font-anton mb-1 uppercase tracking-wide">{item.title}</h4>
                    <p className="dark:text-black/50 text-white/70 text-[13px] leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
