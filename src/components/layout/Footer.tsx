import React, { useState } from 'react';
import { 
  TreePine, ArrowUpRight, Mail, Phone, MapPin, 
  Clock, ShieldCheck, Heart, Send, CheckCircle2, MessageCircle
} from 'lucide-react';
import { PageId } from '../../types';

interface FooterProps {
  navigateTo: (page: PageId) => void;
  openLegalModal: (type: 'privacy' | 'terms' | 'cookies') => void;
}

export const Footer: React.FC<FooterProps> = ({ navigateTo, openLegalModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-charcoal-950 text-cream-200 border-t border-forest-900/40 relative overflow-hidden">
      
      {/* Decorative Wood Texture Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-wood-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-forest-800/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Pre-Footer Banner: Direct Craftsmanship Statement */}
      <div className="border-b border-charcoal-800/80 py-12 px-4 sm:px-6 lg:px-8 bg-forest-950/40">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <span className="editorial-sub text-amber-400 font-bold">
              FROM FOREST TO FINISHED ARCHITECTURAL FORM
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-cream-50 font-medium">
              Ready to elevate your project with certified African timber?
            </h3>
            <p className="text-sm text-cream-300 max-w-2xl font-light">
              Speak with our senior timber engineers for custom sizing, species recommendation, structural lumber schedules, and instant wholesale volume pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => navigateTo('quote')}
              className="btn-gold text-xs px-8 py-4 shadow-xl"
            >
              <span>Get a Custom Quote (Omba Bei)</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="btn-outline text-xs px-6 py-4 border-cream-300/30 text-cream-100 hover:bg-cream-100 hover:text-charcoal-950"
            >
              <span>Contact Sawmill Depots</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          
          {/* Brand Column (Spans 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-forest-900 border border-wood-500/40 flex items-center justify-center text-amber-400">
                <TreePine size={24} />
              </div>
              <div>
                <span className="font-display tracking-[0.22em] text-lg font-bold text-cream-50 uppercase block">
                  KISWAGA
                </span>
                <span className="font-sans text-[11px] tracking-[0.28em] text-wood-400 font-semibold uppercase block">
                  TIMBER HOUSE
                </span>
              </div>
            </div>

            <p className="text-xs text-cream-300 leading-relaxed font-light">
              Kiswaga Timber House is a premier African timber powerhouse and master woodworking house. We combine sustainably harvested indigenous hardwoods, computerized sawmill precision, scientific thermal kiln drying, and bespoke architectural craftsmanship for generational longevity.
            </p>

            {/* Newsletter */}
            <div className="space-y-2 pt-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-amber-400 block">
                The Timber Journal Newsletter
              </span>
              <p className="text-[11px] text-cream-400">
                Quarterly architectural timber insights, seasonal harvest reports & timber price schedules.
              </p>
              
              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-forest-900/60 border border-forest-600/50 text-forest-300 text-xs">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Asante! You are subscribed to the Kiswaga Timber Journal.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    className="bg-charcoal-900 border border-charcoal-700 text-cream-100 text-xs px-3.5 py-2.5 focus:outline-none focus:border-amber-400 w-full placeholder-charcoal-500"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-charcoal-950 px-4 font-bold text-xs flex items-center justify-center transition-colors"
                    aria-label="Subscribe to newsletter"
                  >
                    <Send size={14} />
                  </button>
                </form>
              )}
            </div>

            <div className="flex items-center gap-2 text-[11px] text-wood-400 font-medium">
              <ShieldCheck size={14} className="text-amber-400" />
              <span>100% Chain-of-Custody Sourcing • TFS Licensed</span>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-wood-400 border-b border-charcoal-800 pb-2">
              Company (Kampuni)
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => navigateTo('about')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  About Us (Kuhusu Sisi)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('our-story')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Our Story & Heritage
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('mission-vision')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Mission & Vision
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('team')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Our Master Sawyers & Team
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('why-choose-us')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Why Choose Kiswaga
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('careers')} className="text-cream-300 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>Careers & Apprenticeships</span>
                  <span className="text-[9px] bg-forest-800 text-forest-200 px-1 py-0.2 uppercase font-bold">Hiring</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-wood-400 border-b border-charcoal-800 pb-2">
              Products (Bidhaa Zetu)
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => navigateTo('products')} className="text-cream-300 hover:text-amber-400 transition-colors font-medium text-amber-300">
                  Full Catalog (Bidhaa Zote)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('timber-types')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Timber Types (Aina za Mbao)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('hardwood-timber')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Hardwood (Mninga & Mkangazi)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('softwood-timber')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Softwood (Pine & Cypress)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('wood-products')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  T&G Flooring & Decking
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('custom-orders')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Custom Wood Orders (Vipimo Maalum)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Projects */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-wood-400 border-b border-charcoal-800 pb-2">
              Services & Projects
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => navigateTo('services')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Services Overview (Huduma)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('timber-processing')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Sawmill Processing & Kiln Drying
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('wood-cutting')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Precision Sizing & S4S Planing
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('furniture-carpentry')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Bespoke Furniture & Joinery
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('bulk-wholesale')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Bulk Contractor Wholesale
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('projects')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Projects (Miradi Yetu)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('project-details')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Serengeti Eco-Lodge Case Study
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('gallery')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Immersive Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources & Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-wood-400 border-b border-charcoal-800 pb-2">
              Resources & Depots
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <button onClick={() => navigateTo('sustainability')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Forest Sustainability
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('responsible-sourcing')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Responsible Sourcing
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('quality-standards')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Quality & 6-Stage Standards
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('testimonials')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Client Reviews & Ratings
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('blog')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  Timber Journal & Articles
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('faq')} className="text-cream-300 hover:text-amber-400 transition-colors">
                  FAQ (Maswali Yanayoulizwa)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="text-cream-300 hover:text-amber-400 transition-colors font-semibold text-amber-300">
                  Contact Us (Wasiliana Nasi)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('quote')} className="text-amber-400 hover:text-amber-300 transition-colors font-bold">
                  Request Quote (Omba Bei) →
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Strip with Depots & Hours */}
        <div className="mt-12 pt-8 border-t border-charcoal-800/80 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-cream-300 font-light">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-cream-100 block">Depots & Sawmill Locations</span>
              <span>Dar es Salaam Distribution Depot & Iringa Highland Sawmill Facility, Tanzania</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-cream-100 block">Direct Sawmill Desk</span>
              <a href="tel:+255748090376" className="hover:text-amber-400 font-mono transition-colors">+255 748 090 376</a>
              <span className="text-cream-400 block text-[11px]">info@kiswagatimberhouse.com</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-cream-100 block">Operating Hours</span>
              <span>Mon – Fri: 7:30 AM – 5:30 PM | Sat: 8:00 AM – 2:00 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-charcoal-900 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-cream-400 font-light">
          <div>
            © {new Date().getFullYear()} KISWAGA TIMBER HOUSE. All Rights Reserved. Crafted with reverence for African nature and modern architectural excellence.
          </div>
          
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button 
              onClick={() => openLegalModal('privacy')}
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              onClick={() => openLegalModal('terms')}
              className="hover:text-amber-400 transition-colors"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <button 
              onClick={() => openLegalModal('cookies')}
              className="hover:text-amber-400 transition-colors"
            >
              Cookie Policy & Settings
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
