
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Positions from './pages/Positions';
import Vision from './pages/Vision';
import News from './pages/News';
import Contact from './pages/Contact';
import AchievementDetail from './pages/AchievementDetail';
import PositionDetail from './pages/PositionDetail';
import NewsDetail from './pages/NewsDetail';
import VisionDetail from './pages/VisionDetail';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  // Removed the force-dark useEffect to allow dynamic theme switching

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen dark:bg-[#050505] bg-slate-50 dark:text-white text-slate-900 selection:bg-blue-500 selection:text-white transition-colors duration-1000">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/vision/:id" element={<VisionDetail />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/achievement/:id" element={<AchievementDetail />} />
            <Route path="/position/:id" element={<PositionDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
