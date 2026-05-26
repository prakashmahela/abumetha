
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag, ArrowUpRight } from 'lucide-react';
import { NEWS } from '../constants';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = NEWS.find(n => n.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen dark:bg-black bg-slate-50 flex flex-col items-center justify-center dark:text-white text-slate-900 px-8 transition-colors duration-1000">
        <h1 className="text-4xl font-anton mb-6 uppercase">Article Not Found</h1>
        <Link to="/news" className="text-blue-500 font-bold uppercase tracking-widest text-xs flex items-center space-x-2">
          <ArrowLeft size={16} />
          <span>Back to News Archive</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="dark:bg-[#050505] bg-slate-50 min-h-screen pt-32 pb-24 text-left transition-colors duration-1000">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Back Button */}
        <motion.button 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="group flex items-center space-x-3 dark:text-gray-500 text-slate-400 dark:hover:text-white hover:text-slate-900 transition-colors mb-12"
        >
          <div className="p-3 border dark:border-white/10 border-slate-200 rounded-full group-hover:dark:border-white group-hover:border-slate-900 group-hover:dark:bg-white group-hover:bg-slate-900 group-hover:dark:text-black group-hover:text-white transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Back to Updates</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center gap-6 mb-8">
            <span className="px-4 py-1 border border-blue-500/30 text-blue-500 text-[10px] font-bold uppercase tracking-widest rounded-full">Official Announcement</span>
            <div className="flex items-center space-x-2 dark:text-gray-500 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <Calendar size={14} className="text-blue-500" />
              <span>{article.date}</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-7xl font-anton dark:text-white text-slate-900 uppercase leading-[0.95] tracking-tighter mb-16 max-w-5xl">
            {article.title}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8">
              <div className="space-y-10 dark:text-gray-300 text-slate-600 font-light leading-relaxed text-lg md:text-xl">
                <p className="dark:text-white text-slate-900 font-medium text-2xl border-l-4 border-blue-500 pl-10 py-4 dark:bg-white/[0.02] bg-white rounded-r-3xl leading-snug shadow-sm">
                  {article.summary}
                </p>
                <div className="space-y-8">
                  {article.content?.split('. ').map((para, i) => (
                    <p key={i} className="leading-relaxed">
                      {para}{i === article.content!.split('. ').length - 1 ? '' : '.'}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-20 pt-10 border-t dark:border-white/5 border-slate-200 flex flex-wrap gap-4">
                {['Governance', 'Strategy', 'Nagaland', 'Policy', 'Progress'].map((tag) => (
                  <span key={tag} className="flex items-center space-x-2 px-6 py-2 dark:bg-white/5 bg-white border border-slate-100 dark:border-transparent rounded-full text-[10px] font-bold uppercase tracking-widest dark:text-gray-400 text-slate-400 hover:dark:text-white hover:text-slate-900 transition-colors cursor-pointer shadow-sm">
                    <Tag size={12} className="text-blue-500" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-40 space-y-12">
                <div className="p-10 border dark:border-white/5 border-slate-200 rounded-[3rem] dark:bg-white/[0.01] bg-white shadow-sm">
                   <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] dark:text-gray-500 text-slate-400 mb-8">Strategic Context</h3>
                   <p className="dark:text-gray-400 text-slate-500 text-sm leading-relaxed mb-8 font-light">
                     This update is part of the broader administrative roadmap aimed at fostering transparency and technological adoption across the state's departmental ecosystems. Each milestone reflects our commitment to the socio-economic elevation of Nagaland.
                   </p>
                   <Link to="/vision" className="text-blue-500 font-bold text-[10px] uppercase tracking-widest flex items-center space-x-2 hover:translate-x-2 transition-transform">
                      <span>View Vision Roadmap</span>
                      <ArrowUpRight size={14} />
                   </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NewsDetail;
