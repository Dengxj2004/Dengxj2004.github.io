import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './sections/Hero';
import TimelineSection from './sections/TimelineSection';
import TimelineDetail from './sections/TimelineDetail';
import WorksHighlight from './sections/WorksHighlight';
import WorksDetail from './sections/WorksDetail';
import Photography from './sections/Photography';
import PhotographyDetail from './sections/PhotographyDetail';
import PapersSection from './sections/PapersSection';
import ContactSection from './sections/ContactSection';
import CVPage from './sections/CVPage';
import ThemeToggle from './components/ThemeToggle';
import Navigation from './components/Navigation';
import './App.css';
import './styles/Loading.css';

type PageType = 'home' | 'journey' | 'works' | 'life' | 'cv';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showWorksDetail, setShowWorksDetail] = useState(false);
  const [showPhotoDetail, setShowPhotoDetail] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading resources
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    // Scroll to top when navigating
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setShowWorksDetail(false);
    setShowPhotoDetail(false);
  };

  // Render based on current page
  const renderPage = () => {
    switch (currentPage) {
      case 'journey':
        return <div className="page-enter"><TimelineDetail onBack={handleBackToHome} /></div>;

      case 'works':
        return <div className="page-enter"><WorksDetail onBack={handleBackToHome} /></div>;

      case 'life':
        return <div className="page-enter"><PhotographyDetail onBack={handleBackToHome} /></div>;

      case 'cv':
        return <div className="page-enter"><CVPage onBack={handleBackToHome} /></div>;

      case 'home':
      default:
        // Show detail pages if triggered from home page
        if (showPhotoDetail) {
          return <div className="page-enter"><PhotographyDetail onBack={() => setShowPhotoDetail(false)} /></div>;
        }
        if (showWorksDetail) {
          return <div className="page-enter"><WorksDetail onBack={() => setShowWorksDetail(false)} /></div>;
        }

        // Otherwise show the main scrolling homepage
        return (
          <div className="app-container page-enter">
            <Hero />
            <TimelineSection />
            <WorksHighlight onExplore={() => setShowWorksDetail(true)} />
            <Photography onExplore={() => setShowPhotoDetail(true)} />
            <PapersSection />
            <ContactSection />
          </div>
        );
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        ) : (
          <>
            <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
            <ThemeToggle onToggle={toggleTheme} currentTheme={theme} />
            {renderPage()}
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
