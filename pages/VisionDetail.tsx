
import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Globe, Sparkles, Heart, ArrowUpRight } from 'lucide-react';
import { VISION_PILLARS } from '../constants';

const VisionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pillar = VISION_PILLARS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!pillar) {
    return (
      <div className="min-h-screen dark:bg-black bg-slate-50 flex flex-col items-center justify-center dark:text-white text-slate-900 px-8 transition-colors duration-1000">
        <h1 className="text-4xl font-anton mb-6 uppercase">Pillar Not Found</h1>
        <Link to="/vision" className="text-blue-500 font-bold uppercase tracking-widest text-xs flex items-center space-x-2">
          <ArrowLeft size={16} />
          <span>Back to Vision</span>
        </Link>
      </div>
    );
  }

  const getIcon = (name: string) => {
    const props = { size: 48, style: { color: pillar.color } };
    switch (name) {
      case 'Zap': return <Zap {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Heart': return <Heart {...props} />;
      default: return <Sparkles {...props} />;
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
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Return to Perspectives</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-12 relative">
              <div className="mb-10">{getIcon(pillar.icon)}</div>
              <span className="text-xs font-bold uppercase tracking-[0.6em] mb-6 block" style={{ color: pillar.color }}>Mandate Pillar // {pillar.tag}</span>
              <h1 className="text-5xl md:text-8xl font-anton dark:text-white text-slate-900 uppercase leading-[0.9] tracking-tighter mb-8">
                {pillar.title}
              </h1>
              <div className="h-1 w-32 rounded-full mb-12" style={{ backgroundColor: pillar.color }}></div>
            </div>

            <div className="space-y-12 dark:text-gray-400 text-slate-600 font-light leading-relaxed">
              <p className="text-2xl md:text-3xl font-medium dark:text-white text-slate-900 italic">
                "{pillar.description}"
              </p>
              
              <div className="text-lg md:text-xl space-y-10">
                {pillar.longDescription.split('. ').map((para, idx) => (
                  <p key={idx} className="border-l dark:border-white/10 border-slate-200 pl-8 leading-relaxed">
                    {para}{idx === pillar.longDescription.split('. ').length - 1 ? '' : '.'}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-20 flex flex-wrap gap-8">
              <div className="p-10 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[3rem] flex-1 min-w-[300px] relative overflow-hidden group shadow-sm">
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight size={20} className="dark:text-white/20 text-slate-300" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-6">Strategic Impact</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Empowering local communities by integrating tribal wisdom with global market standards.</p>
              </div>
              <div className="p-10 dark:bg-white/[0.02] bg-white border dark:border-white/5 border-slate-200 rounded-[3rem] flex-1 min-w-[300px] relative overflow-hidden group shadow-sm">
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight size={20} className="dark:text-white/20 text-slate-300" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest dark:text-gray-500 text-slate-400 mb-6">Execution Status</h4>
                <p className="dark:text-white text-slate-900 font-medium uppercase text-lg leading-tight">Phased rollout across administrative districts with measurable socio-economic benchmarks.</p>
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
                <div className="absolute top-0 right-0 w-32 h-32 dark:opacity-[0.05] opacity-10 pointer-events-none -mr-10 -mt-10" style={{ color: pillar.color }}>
                   {getIcon(pillar.icon)}
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] dark:text-black/40 text-white/40 mb-10">Pillar Deliverables</h4>
                <ul className="space-y-8">
                   {[
                     "Deployment of cross-district infrastructure projects",
                     "State-wide capacity building workshops for regional leaders",
                     "Integration of digital monitoring systems for transparent governance"
                   ].map((item, i) => (
                     <li key={i} className="flex items-start space-x-5">
                        <div className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: pillar.color }}></div>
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

export default VisionDetail;
