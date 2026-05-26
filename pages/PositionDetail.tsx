
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Users, TrendingUp, Trophy, Briefcase } from 'lucide-react';
import { POSITIONS } from '../constants';

const PositionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const position = POSITIONS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!position) {
    return (
      <div className="min-h-screen dark:bg-black bg-slate-50 flex flex-col items-center justify-center dark:text-white text-slate-900 px-8 transition-colors duration-1000">
        <h1 className="text-4xl font-anton mb-6 uppercase">Position Mandate Not Found</h1>
        <Link to="/" className="text-blue-500 font-bold uppercase tracking-widest text-xs flex items-center space-x-2">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  const getIcon = (name: string) => {
    const props = { size: 48, className: "text-blue-500 mb-8" };
    switch (name) {
      case 'Shield': return <Shield {...props} />;
      case 'Users': return <Users {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      default: return <Briefcase {...props} />;
    }
  };

  return (
    <div className="dark:bg-[#050505] bg-slate-50 min-h-screen pt-32 pb-24 text-left transition-colors duration-1000">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Back Button */}
        <motion.button 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="group flex items-center space-x-3 dark:text-gray-500 text-slate-400 dark:hover:text-white hover:text-slate-900 transition-colors mb-16"
        >
          <div className="p-3 border dark:border-white/10 border-slate-200 rounded-full group-hover:dark:border-white group-hover:border-slate-900 group-hover:dark:bg-white group-hover:bg-slate-900 group-hover:dark:text-black group-hover:text-white transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Return to Mandates</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-12">
              {getIcon(position.icon)}
              <span className="text-xs font-bold uppercase tracking-[0.6em] text-blue-500 mb-6 block">Strategic Mandate // {position.period}</span>
              <h1 className="text-5xl md:text-8xl font-anton dark:text-white text-slate-900 uppercase leading-[0.9] tracking-tighter mb-8">
                {position.title}
              </h1>
              <div className="h-1 w-32 bg-blue-600 rounded-full mb-12"></div>
            </div>

            <div className="space-y-10 dark:text-gray-400 text-slate-600 font-light leading-relaxed">
              <p className="text-2xl md:text-3xl font-medium dark:text-white text-slate-900 italic">
                {position.organization}
              </p>
              <div className="text-lg md:text-xl space-y-8">
                {position.longDescription?.split('. ').map((sentence, idx) => (
                  <p key={idx} className="border-l dark:border-white/10 border-slate-200 pl-8">
                    {sentence}{idx === position.longDescription!.split('. ').length - 1 ? '' : '.'}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-20 flex flex-wrap gap-8">
              <div className="p-8 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] flex-1 min-w-[300px] shadow-sm">
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-4">Focus Area</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Implementing visionary strategies to elevate Nagaland's global socioeconomic standing.</p>
              </div>
              <div className="p-8 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] flex-1 min-w-[300px] shadow-sm">
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-4">Leadership Value</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Catalyzing progress through high-level administrative excellence and strategic foresight.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-40 space-y-12">
              <div className="p-12 dark:bg-white bg-slate-900 dark:text-black text-white rounded-[4rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 dark:opacity-[0.05] opacity-10 pointer-events-none -mr-10 -mt-10 dark:text-blue-500 text-white">
                   {getIcon(position.icon)}
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] dark:text-black/40 text-white/40 mb-10">Ongoing Deliverables</h4>
                <ul className="space-y-8">
                   {[
                     "Continuous Policy Innovation & Implementation tracking for state outcomes",
                     "Institutional Capability Building across key governmental departments",
                     "Global Diplomatic Outreach to foster trade and cultural exchange corridors"
                   ].map((item, i) => (
                     <li key={i} className="flex items-start space-x-5">
                        <div className="mt-1.5 w-2 h-2 rounded-full shrink-0 bg-blue-600"></div>
                        <span className="font-bold text-[11px] uppercase tracking-widest leading-relaxed">{item}</span>
                     </li>
                   ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PositionDetail;
