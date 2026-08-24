import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, X, Check } from 'lucide-react';

interface CookieBannerProps {
  openCookieModal: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ openCookieModal }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('kiswaga_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('kiswaga_cookie_consent', 'all');
    setShow(false);
  };

  const handleAcceptNecessary = () => {
    localStorage.setItem('kiswaga_cookie_consent', 'necessary');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 p-4 sm:p-6 bg-charcoal-950/95 text-cream-100 border-t border-forest-800/80 backdrop-blur-md shadow-2xl animate-reveal">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-start gap-4">
          <div className="p-2.5 bg-forest-900 text-amber-400 shrink-0 border border-forest-700">
            <Cookie size={22} />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-serif font-semibold text-cream-50 flex items-center gap-2">
              <span>Privacy & Cookie Preferences</span>
              <span className="text-[10px] uppercase tracking-wider bg-forest-900 text-amber-400 px-2 py-0.5 font-sans font-bold">
                GDPR & Data Protection
              </span>
            </h4>
            <p className="text-xs text-cream-300 font-light max-w-3xl leading-relaxed">
              Kiswaga Timber House uses cookies to personalize your architectural timber browsing experience, remember your measurement calculator preferences, and optimize high-resolution wood grain photography loading.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
          <button
            onClick={openCookieModal}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cream-300 hover:text-amber-400 border border-charcoal-700 hover:border-amber-400 transition-colors flex-1 md:flex-none text-center"
          >
            Preferences
          </button>
          <button
            onClick={handleAcceptNecessary}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cream-200 bg-charcoal-800 hover:bg-charcoal-700 transition-colors flex-1 md:flex-none text-center"
          >
            Necessary Only
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-charcoal-950 bg-amber-500 hover:bg-amber-400 transition-colors flex-1 md:flex-none text-center shadow-md flex items-center justify-center gap-1.5"
          >
            <Check size={14} />
            <span>Accept All</span>
          </button>
        </div>

      </div>
    </div>
  );
};
