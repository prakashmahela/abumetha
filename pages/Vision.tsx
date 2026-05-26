
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Globe, Heart, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VISION_PILLARS } from '../constants';

const BorderBeam = ({ color = "#3b82f6", duration = 8, delay = 0, size = 15 }) => (
  <div className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden mask-border z-20">
    <motion.div
      className="absolute inset-[-150%] opacity-20 dark:opacity-60 transition-opacity duration-1000"
      style={{
        background: `conic-gradient(from 0deg, transparent, ${color}, transparent ${size}%, transparent ${100 - size}%, ${color}, transparent)`,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear", delay }}
    />
    <style dangerouslySetInnerHTML={{ __html: `
      .mask-border {
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        padding: 1.5px;
      }
    `}} />
  </div>
);

const Vision: React.FC = () => {
  const getIcon = (name: string) => {
    const props = { className: "transition-colors duration-500" };
    switch (name) {
      case 'Zap': return <Zap {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Heart': return <Heart {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-20 px-8 min-h-screen transition-colors duration-1000 dark:bg-black bg-slate-50">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mb-16 md:mb-20 text-left"
        >
          <div className="h-px w-20 bg-blue-600 mb-8 md:mb-10"></div>
          <h1 className="text-[clamp(2.5rem,10vw,7rem)] font-anton leading-none mb-8 md:mb-12 dark:text-white text-slate-900 uppercase">
            Future <br/><span className="dark:text-gray-500 text-slate-300">Perspectives.</span>
          </h1>
          <p className="text-xl md:text-2xl dark:text-gray-400 text-black font-light leading-relaxed">
            Nagaland stands at the intersection of immense tradition and untapped global potential. My vision is to build the bridge that allows our people to cross into a new era of excellence without losing our soul.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20 md:mb-24">
          {VISION_PILLARS.map((pillar, idx) => (
            <Link to={`/vision/${pillar.id}`} key={idx} className="block group">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ 
                  opacity: 1, 
                  y: [0, -15, 0] 
                }}
                viewport={{ once: true }}
                transition={{ 
                  opacity: { duration: 0.8, delay: idx * 0.1 },
                  y: { 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut", 
                    delay: idx * 0.5 
                  } 
                }}
                className="dark:bg-[#080808] bg-white border dark:border-white/5 border-slate-200 p-10 md:p-16 relative hover:dark:bg-[#0c0c0c] hover:bg-slate-50 transition-all duration-700 text-left rounded-[2.5rem] md:rounded-[3rem] overflow-hidden h-full flex flex-col shadow-sm hover:shadow-2xl"
              >
                <BorderBeam color={pillar.color} duration={10} delay={idx * 0.8} />
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8 md:mb-12">
                    <div className="w-14 h-14 md:w-16 md:h-16 dark:bg-white/5 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-700 relative overflow-hidden" style={{ backgroundColor: `${pillar.color}15` }}>
                      <div className="absolute inset-0 bg-white/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10" style={{ color: pillar.color }}>{getIcon(pillar.icon)}</div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] dark:text-gray-600 text-black group-hover:dark:text-white group-hover:text-slate-900 transition-colors">
                      Pillar {idx + 1} // {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-anton dark:text-white text-slate-900 mb-6 md:mb-8 transition-all uppercase leading-tight group-hover:text-blue-600">
                    {pillar.title}
                  </h3>
                  <p className="dark:text-gray-400 text-black text-lg leading-relaxed max-w-md group-hover:dark:text-gray-300 group-hover:text-slate-800 transition-colors font-light mb-8 md:mb-12">
                    {pillar.description}
                  </p>
                  
                  <div className="mt-auto flex items-center space-x-3 text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 opacity-0 group-hover:opacity-100 transition-all">
                    <span>Explore Roadmap</span>
                    <div className="w-6 h-px bg-blue-600"></div>
                  </div>
                </div>
                
                {/* Subtle ambient glow */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none"
                  style={{ 
                    background: `radial-gradient(circle at center, ${pillar.color}, transparent 70%)` 
                  }}
                />
              </motion.div>
            </Link>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden border dark:border-white/10 border-slate-200 dark:bg-white/5 bg-white shadow-xl dark:shadow-none p-10 md:p-20 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-6xl font-anton dark:text-white text-slate-900 mb-8 md:mb-10 uppercase leading-tight italic">"Empowerment begins with a shared dream."</h2>
            <div className="flex flex-col items-center space-y-4 md:space-y-6">
               <div className="h-px w-20 md:w-24 bg-blue-500/50"></div>
               <div>
                 <p className="text-sm font-anton uppercase dark:text-white text-slate-900 tracking-widest">Abu Metha</p>
                 <p className="text-[10px] uppercase tracking-widest dark:text-gray-500 text-black font-bold">Advisor to Chief Minister</p>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Vision;
