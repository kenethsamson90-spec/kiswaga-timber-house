import React, { useState } from 'react';
import { X, ShieldCheck, FileText, Cookie, Check } from 'lucide-react';

interface LegalModalsProps {
  activeModal: 'privacy' | 'terms' | 'cookies' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ activeModal, onClose }) => {
  const [cookieAnalytics, setCookieAnalytics] = useState(true);
  const [cookieMarketing, setCookieMarketing] = useState(false);
  const [cookieSaved, setCookieSaved] = useState(false);

  if (!activeModal) return null;

  const handleSaveCookiePreferences = () => {
    localStorage.setItem('kiswaga_cookie_analytics', String(cookieAnalytics));
    localStorage.setItem('kiswaga_cookie_marketing', String(cookieMarketing));
    localStorage.setItem('kiswaga_cookie_consent', 'custom');
    setCookieSaved(true);
    setTimeout(() => {
      setCookieSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-950/80 backdrop-blur-md animate-reveal">
      <div 
        className="w-full max-w-3xl bg-cream-50 dark:bg-charcoal-900 border border-charcoal-300 dark:border-charcoal-700 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 border-b border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between bg-cream-100/60 dark:bg-charcoal-950">
          <div className="flex items-center gap-3">
            {activeModal === 'privacy' && <ShieldCheck className="text-amber-500" size={24} />}
            {activeModal === 'terms' && <FileText className="text-amber-500" size={24} />}
            {activeModal === 'cookies' && <Cookie className="text-amber-500" size={24} />}
            <div>
              <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {activeModal === 'privacy' && 'Privacy Policy & Data Protection'}
                {activeModal === 'terms' && 'Terms & Conditions of Timber Trade'}
                {activeModal === 'cookies' && 'Cookie Policy & Custom Settings'}
              </h3>
              <span className="text-[11px] text-charcoal-500 dark:text-charcoal-400 font-mono">
                Kiswaga Timber House Governance • Last Updated 2024
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-charcoal-400 hover:text-charcoal-800 dark:hover:text-cream-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-charcoal-700 dark:text-cream-300 font-light leading-relaxed">
          
          {activeModal === 'privacy' && (
            <>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  1. Information We Collect
                </h4>
                <p>
                  Kiswaga Timber House collects contact information (name, email, phone number, delivery address) submitted voluntarily through our quote request forms, contact desk, and timber calculator inquiries. We do not sell or lease personal data to third parties.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  2. Purpose of Data Processing
                </h4>
                <p>
                  Data is processed strictly to generate custom timber volume quotations, coordinate sawmill dispatch logistics, provide TFS-compliant timber movement documentation, and answer architectural woodcraft inquiries.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  3. Sustainable Forestry Compliance Records
                </h4>
                <p>
                  As an official timber processor, customer transaction records related to indigenous hardwood purchases may be archived in compliance with Tanzania Forest Services (TFS) chain-of-custody requirements.
                </p>
              </div>
            </>
          )}

          {activeModal === 'terms' && (
            <>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  1. Timber Quality & Moisture Specifications
                </h4>
                <p>
                  All structural hardwood and softwood lumber supplied by Kiswaga Timber House is graded according to East African SABS and TBS grading standards. Kiln-dried batches are certified to have an average moisture content of 10%–12% upon dispatch from our kilns.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  2. Natural Wood Characteristics & Tolerances
                </h4>
                <p>
                  Solid natural timber possesses organic variations in grain figure, natural color tone, and subtle growth characteristics. Standard dimensional tolerances for S4S planed timber are ±0.5mm.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-charcoal-900 dark:text-cream-100 font-serif">
                  3. Delivery & Site Offloading
                </h4>
                <p>
                  Deliveries arranged via Kiswaga flatbed fleet include on-site hydraulic offloading where accessible. Contractors are responsible for providing clear flat access paths to the offloading zone.
                </p>
              </div>
            </>
          )}

          {activeModal === 'cookies' && (
            <div className="space-y-6">
              <p>
                Configure which cookies and local storage tokens you permit while browsing the Kiswaga Timber House website.
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-800 flex items-center justify-between">
                  <div className="space-y-1 pr-4">
                    <span className="font-bold text-charcoal-900 dark:text-cream-100 block">Strictly Necessary Cookies</span>
                    <p className="text-[11px] text-charcoal-500 dark:text-charcoal-400">
                      Essential for navigation, theme preferences (Dark/Light mode), and basic website functionality. Cannot be disabled.
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-forest-700 dark:text-forest-400 bg-forest-100 dark:bg-forest-950 px-2 py-1 uppercase">
                    Always Active
                  </span>
                </div>

                <div className="p-4 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-800 flex items-center justify-between">
                  <div className="space-y-1 pr-4">
                    <span className="font-bold text-charcoal-900 dark:text-cream-100 block">Measurement & Calculator Analytics</span>
                    <p className="text-[11px] text-charcoal-500 dark:text-charcoal-400">
                      Allows the Timber Volume Calculator to remember your selected wood species, dimensions, and unit conversions.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={cookieAnalytics}
                    onChange={(e) => setCookieAnalytics(e.target.checked)}
                    className="w-5 h-5 accent-wood-600 rounded"
                  />
                </div>

                <div className="p-4 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-300 dark:border-charcoal-800 flex items-center justify-between">
                  <div className="space-y-1 pr-4">
                    <span className="font-bold text-charcoal-900 dark:text-cream-100 block">Personalized Architectural Updates</span>
                    <p className="text-[11px] text-charcoal-500 dark:text-charcoal-400">
                      Helps us recommend relevant timber species articles and custom project case studies.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={cookieMarketing}
                    onChange={(e) => setCookieMarketing(e.target.checked)}
                    className="w-5 h-5 accent-wood-600 rounded"
                  />
                </div>
              </div>

              {cookieSaved ? (
                <div className="p-3 bg-forest-900 text-amber-400 text-xs flex items-center gap-2">
                  <Check size={16} />
                  <span>Preferences saved successfully!</span>
                </div>
              ) : (
                <button
                  onClick={handleSaveCookiePreferences}
                  className="btn-gold w-full text-xs py-3"
                >
                  Save Custom Preferences
                </button>
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-cream-100 dark:bg-charcoal-950 border-t border-charcoal-200 dark:border-charcoal-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-charcoal-800 text-cream-100 hover:bg-charcoal-700 text-xs uppercase tracking-wider font-semibold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
