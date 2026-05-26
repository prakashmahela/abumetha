
import React from 'react';
import { motion } from 'framer-motion';
import { POSITIONS } from '../constants';
import { Shield, Users, TrendingUp, Trophy, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Positions: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Shield': return <Shield size={32} />;
      case 'Users': return <Users size={32} />;
      case 'TrendingUp': return <TrendingUp size={32} />;
      case 'Trophy': return <Trophy size={32} />;
      default: return <TrendingUp size={32} />;
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-20 px-6 dark:bg-black bg-slate-50 min-h-screen transition-colors duration-1000">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 md:mb-20 text-center max-w-2xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-anton mb-6 uppercase dark:text-white text-slate-900 tracking-tighter">Positions of <span className="dark:text-gray-500 text-slate-300">Trust.</span></h1>
          <p className="dark:text-gray-400 text-black font-light leading-relaxed">Serving the people of Nagaland through multi-faceted leadership across governance, politics, economy, and sports.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {POSITIONS.map((pos, idx) => (
            <Link to={`/position/${pos.id}`} key={idx} className="block group">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 hover:border-blue-500/40 transition-all duration-500 h-full flex flex-col justify-between relative overflow-hidden group-hover:dark:bg-[#0d0d0d] group-hover:bg-slate-50 shadow-sm hover:shadow-2xl"
              >
                {/* Decorative background element */}
                <div className="absolute -top-12 -right-12 opacity-[0.03] group-hover:opacity-[0.07] group-hover:scale-110 transition-all duration-1000 dark:text-white text-slate-900 pointer-events-none">
                  {getIcon(pos.icon)}
                </div>

                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 md:mb-10 gap-4">
                    <div className="dark:bg-white/5 bg-slate-100 p-4 rounded-2xl w-fit group-hover:bg-blue-600 text-blue-600 group-hover:text-white transition-all duration-500 border border-slate-200 dark:border-transparent">
                      {getIcon(pos.icon)}
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] dark:text-gray-500 text-black dark:bg-white/5 bg-slate-200 px-4 py-1.5 rounded-full group-hover:dark:text-white group-hover:text-slate-900 transition-colors">
                        {pos.period}
                      </span>
                    </div>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-anton mb-3 uppercase dark:text-white text-slate-900 tracking-tight leading-none group-hover:text-blue-500 transition-colors">
                    {pos.title}
                  </h2>
                  <p className="dark:text-gray-500 text-black font-bold text-[11px] mb-6 md:mb-8 uppercase tracking-[0.3em]">
                    {pos.organization}
                  </p>
                  
                  <div className="space-y-4 md:space-y-6 dark:text-gray-400 text-black leading-relaxed mb-8 md:mb-10 font-light">
                    <p className="text-lg group-hover:dark:text-gray-200 group-hover:text-slate-900 transition-colors">{pos.description}</p>
                    <div className="h-px w-12 dark:bg-white/10 bg-slate-300 group-hover:w-20 group-hover:bg-blue-500 transition-all duration-700"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center space-x-3 dark:text-white text-slate-900 font-bold text-[10px] uppercase tracking-[0.4em] group-hover:text-blue-500 transition-colors">
                    <span>Explore Mandate</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="w-12 h-12 rounded-full border dark:border-white/10 border-slate-300 flex items-center justify-center dark:bg-white/5 bg-slate-100 dark:text-white text-slate-900 group-hover:dark:bg-white group-hover:bg-slate-900 group-hover:dark:text-black group-hover:text-white transition-all duration-500">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Positions;
