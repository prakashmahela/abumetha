import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { NEWS } from '../constants';

const News: React.FC = () => {
  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6 md:px-10 min-h-screen site-surface transition-colors duration-700">
      <div className="max-w-[1380px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="mb-10 md:mb-14"
        >
          <span className="eyebrow">Official updates</span>
          <h1 className="section-title max-w-4xl">Strategic updates and public dispatches.</h1>
          <p className="section-copy max-w-2xl mt-5">A cleaner archive layout with two cards per row, fixed image loading and strong mobile alignment.</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {NEWS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <Link to={`/news/${item.id}`} className="news-card group h-full">
                <img src={item.image} alt={item.title} />
                <div>
                  <p><Calendar size={12} /> {item.date}</p>
                  <h3>{item.title}</h3>
                  <span>Read update <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
