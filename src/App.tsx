import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { WhatsAppFloating } from './components/layout/WhatsAppFloating';
import { CookieBanner } from './components/layout/CookieBanner';
import { LegalModals } from './components/interactive/LegalModals';

// Import All 30 Main Pages + 404
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { MissionVisionPage } from './pages/MissionVisionPage';
import { TeamPage } from './pages/TeamPage';
import { ProductsPage } from './pages/ProductsPage';
import { TimberTypesPage } from './pages/TimberTypesPage';
import { HardwoodTimberPage } from './pages/HardwoodTimberPage';
import { SoftwoodTimberPage } from './pages/SoftwoodTimberPage';
import { WoodProductsPage } from './pages/WoodProductsPage';
import { CustomOrdersPage } from './pages/CustomOrdersPage';
import { ServicesPage } from './pages/ServicesPage';
import { TimberProcessingPage } from './pages/TimberProcessingPage';
import { WoodCuttingPage } from './pages/WoodCuttingPage';
import { FurnitureCarpentryPage } from './pages/FurnitureCarpentryPage';
import { BulkWholesalePage } from './pages/BulkWholesalePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { GalleryPage } from './pages/GalleryPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { ResponsibleSourcingPage } from './pages/ResponsibleSourcingPage';
import { QualityStandardsPage } from './pages/QualityStandardsPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqPage } from './pages/FaqPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailsPage } from './pages/BlogDetailsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';
import { NotFoundPage } from './pages/NotFoundPage';

import { Phone, MessageCircle, MapPin, Send } from 'lucide-react';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [pageParams, setPageParams] = useState<Record<string, string>>({});
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('kiswaga_theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  // Sync dark mode class with root HTML
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kiswaga_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kiswaga_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  // Hash & URL Synchronization for direct link access
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      const validPages: PageId[] = [
        'home', 'about', 'our-story', 'mission-vision', 'team', 'products',
        'timber-types', 'hardwood-timber', 'softwood-timber', 'wood-products',
        'custom-orders', 'services', 'timber-processing', 'wood-cutting',
        'furniture-carpentry', 'bulk-wholesale', 'projects', 'project-details',
        'gallery', 'sustainability', 'responsible-sourcing', 'quality-standards',
        'why-choose-us', 'testimonials', 'faq', 'blog', 'blog-details',
        'careers', 'contact', 'quote', 'not-found'
      ];
      if (hash && validPages.includes(hash as PageId)) {
        setCurrentPage(hash as PageId);
      } else if (!hash) {
        setCurrentPage('home');
      } else {
        setCurrentPage('not-found');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, params?: Record<string, string>) => {
    if (params) setPageParams(params);
    const newHash = `#/${page}`;
    // Try to update the hash normally; if that is blocked in some environments,
    // fallback to history API and manually dispatch a hashchange to ensure handlers run.
    try {
      if (window.location.hash !== newHash) {
        window.location.hash = newHash;
      } else {
        // same hash -> force handler
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
    } catch (err) {
      try {
        history.pushState(null, '', newHash);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      } catch (e) {
        // Last resort: update state directly
        setCurrentPage(page);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage navigateTo={navigateTo} />;
      case 'our-story':
        return <OurStoryPage navigateTo={navigateTo} />;
      case 'mission-vision':
        return <MissionVisionPage navigateTo={navigateTo} />;
      case 'team':
        return <TeamPage navigateTo={navigateTo} />;
      case 'products':
        return <ProductsPage navigateTo={navigateTo} />;
      case 'timber-types':
        return <TimberTypesPage navigateTo={navigateTo} />;
      case 'hardwood-timber':
        return <HardwoodTimberPage navigateTo={navigateTo} />;
      case 'softwood-timber':
        return <SoftwoodTimberPage navigateTo={navigateTo} />;
      case 'wood-products':
        return <WoodProductsPage navigateTo={navigateTo} />;
      case 'custom-orders':
        return <CustomOrdersPage navigateTo={navigateTo} />;
      case 'services':
        return <ServicesPage navigateTo={navigateTo} />;
      case 'timber-processing':
        return <TimberProcessingPage navigateTo={navigateTo} />;
      case 'wood-cutting':
        return <WoodCuttingPage navigateTo={navigateTo} />;
      case 'furniture-carpentry':
        return <FurnitureCarpentryPage navigateTo={navigateTo} />;
      case 'bulk-wholesale':
        return <BulkWholesalePage navigateTo={navigateTo} />;
      case 'projects':
        return <ProjectsPage navigateTo={navigateTo} />;
      case 'project-details':
        return <ProjectDetailsPage navigateTo={navigateTo} />;
      case 'gallery':
        return <GalleryPage navigateTo={navigateTo} />;
      case 'sustainability':
        return <SustainabilityPage navigateTo={navigateTo} />;
      case 'responsible-sourcing':
        return <ResponsibleSourcingPage navigateTo={navigateTo} />;
      case 'quality-standards':
        return <QualityStandardsPage navigateTo={navigateTo} />;
      case 'why-choose-us':
        return <WhyChooseUsPage navigateTo={navigateTo} />;
      case 'testimonials':
        return <TestimonialsPage navigateTo={navigateTo} />;
      case 'faq':
        return <FaqPage navigateTo={navigateTo} />;
      case 'blog':
        return <BlogPage navigateTo={navigateTo} />;
      case 'blog-details':
        return <BlogDetailsPage navigateTo={navigateTo} />;
      case 'careers':
        return <CareersPage navigateTo={navigateTo} />;
      case 'contact':
        return <ContactPage navigateTo={navigateTo} />;
      case 'quote':
        return <QuotePage navigateTo={navigateTo} initialParams={pageParams} />;
      case 'not-found':
      default:
        return <NotFoundPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-charcoal-900 dark:bg-charcoal-950 dark:text-cream-50 transition-colors duration-300 font-sans selection:bg-wood-600 selection:text-white">
      
      {/* Sticky Luxury Header */}
      <Header
        currentPage={currentPage}
        navigateTo={navigateTo}
        isDark={isDark}
        toggleTheme={toggleTheme}
        openSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Dynamic Viewport */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Luxury Footer */}
      <Footer
        navigateTo={navigateTo}
        openLegalModal={(type) => setLegalModal(type)}
      />

      {/* Global Search Modal (Ctrl + K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        navigateTo={navigateTo}
      />

      {/* Floating WhatsApp Concierge Drawer */}
      <WhatsAppFloating />

      {/* Cookie Consent Banner */}
      <CookieBanner openCookieModal={() => setLegalModal('cookies')} />

      {/* Legal & Cookie Preference Modals */}
      <LegalModals
        activeModal={legalModal}
        onClose={() => setLegalModal(null)}
      />

      {/* Mobile Bottom Quick Action Bar (Rule 40: Call | WhatsApp | Location | Quote) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-charcoal-950/95 border-t border-charcoal-800 text-cream-100 flex items-center justify-around py-2 px-2 sm:hidden backdrop-blur-md">
        <a
          href="tel:+255748090376"
          className="flex flex-col items-center gap-0.5 text-[10px] text-cream-300 hover:text-amber-400 py-1"
        >
          <Phone size={16} />
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/255748090376"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 text-[10px] text-emerald-400 hover:text-emerald-300 py-1"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>
        <button
          onClick={() => navigateTo('contact')}
          className="flex flex-col items-center gap-0.5 text-[10px] text-cream-300 hover:text-amber-400 py-1"
        >
          <MapPin size={16} />
          <span>Depots</span>
        </button>
        <button
          onClick={() => navigateTo('quote')}
          className="flex items-center gap-1 bg-amber-500 text-charcoal-950 px-3 py-1.5 font-bold uppercase tracking-wider text-[11px] shadow-md"
        >
          <Send size={12} />
          <span>Quote</span>
        </button>
      </div>

    </div>
  );
}
export default App;
