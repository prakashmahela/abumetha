import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5 md:py-7'}`}>
      <div className={`absolute inset-0 transition-all duration-500 ${scrolled ? 'bg-white/78 dark:bg-black/72 backdrop-blur-2xl border-b border-slate-200/70 dark:border-white/10 shadow-sm' : 'bg-transparent'}`} />
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 md:h-11 md:w-11 rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-black grid place-items-center text-[11px] font-black tracking-wider shrink-0">AM</div>
          <div className="leading-none min-w-0">
            <p className="font-anton text-[18px] md:text-2xl uppercase tracking-tight text-slate-950 dark:text-white truncate">{PERSONAL_INFO.name}</p>
            <p className="mt-1 text-[8px] md:text-[9px] uppercase tracking-[0.45em] font-black text-blue-600 truncate">Legacy</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 lg:gap-11">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} className={`nav-link ${active ? 'active' : ''}`}>
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={toggleTheme} className="theme-btn" aria-label="Toggle light and dark mode">
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
          <Link to="/contact" className="nav-cta">Consult</Link>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button onClick={toggleTheme} className="mobile-icon-btn" aria-label="Toggle light and dark mode">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen((value) => !value)} className="mobile-icon-btn" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-3 top-[76px] z-40 md:hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white/94 dark:bg-[#050505]/94 backdrop-blur-2xl p-4 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link key={link.path} to={link.path} className={`mobile-menu-card ${active ? 'active' : ''}`}>
                    {link.name}
                  </Link>
                );
              })}
              <Link to="/contact" className="mobile-menu-card active">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
