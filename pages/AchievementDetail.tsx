
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Shield, TrendingUp, Globe, Award, Target } from 'lucide-react';
import { KEY_ACHIEVEMENTS } from '../constants';

const AchievementDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const achievement = KEY_ACHIEVEMENTS.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!achievement) {
    return (
      <div className="min-h-screen dark:bg-black bg-slate-50 flex flex-col items-center justify-center dark:text-white text-slate-900 px-8 transition-colors duration-1000">
        <h1 className="text-4xl font-anton mb-6 uppercase">Achievement Not Found</h1>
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
      case 'Trophy': return <Trophy {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Award': return <Award {...props} />;
      default: return <Target {...props} />;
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
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Back to Overview</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-12">
              {getIcon(achievement.icon)}
              <span className="text-xs font-bold uppercase tracking-[0.6em] text-blue-500 mb-6 block">Case Study // {achievement.organization}</span>
              <h1 className="text-5xl md:text-8xl font-anton dark:text-white text-slate-900 uppercase leading-[0.9] tracking-tighter mb-8">
                {achievement.title}
              </h1>
              <div className="h-1 w-32 bg-blue-600 rounded-full mb-12"></div>
            </div>

            <div className="space-y-10 dark:text-gray-400 text-slate-600 font-light leading-relaxed">
              <p className="text-2xl md:text-3xl font-medium dark:text-white text-slate-900 italic">
                "{achievement.description}"
              </p>
              <div className="text-lg md:text-xl space-y-8">
                {achievement.longDescription?.split('. ').map((sentence, idx) => (
                  <p key={idx} className="border-l dark:border-white/10 border-slate-200 pl-8">
                    {sentence}{idx === achievement.longDescription!.split('. ').length - 1 ? '' : '.'}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-20 flex flex-wrap gap-8">
              <div className="p-8 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] flex-1 min-w-[300px] shadow-sm">
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-4">Core Objective</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Transformation of Nagaland's regional development through sports and economic strategy.</p>
              </div>
              <div className="p-8 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[2.5rem] flex-1 min-w-[300px] shadow-sm">
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-4">Key Result</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Significant uptick in local employment and global representation of Naga talent.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-40 space-y-12">
              <div className="p-10 dark:bg-white bg-slate-900 dark:text-black text-white rounded-[3rem] shadow-2xl">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] dark:text-black/40 text-white/40 mb-8">Strategic Roadmap</h4>
                <ul className="space-y-6">
                   {[
                     "Expansion of digital scouting networks across the state's educational institutions",
                     "State-wide infrastructure revitalization and high-performance center development",
                     "International outreach programs for Naga talent in global economic and creative markets"
                   ].map((item, i) => (
                     <li key={i} className="flex items-start space-x-4">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                        <span className="font-bold text-xs uppercase tracking-widest leading-relaxed">{item}</span>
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

export default AchievementDetail;
