import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Search, Moon, Sun, ChevronDown, 
  ArrowUpRight, ShieldCheck, TreePine, PhoneCall, Sparkles
} from 'lucide-react';
import { PageId } from '../../types';

interface HeaderProps {
  currentPage: PageId;
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
  isDark: boolean;
  toggleTheme: () => void;
  openSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  navigateTo,
  isDark,
  toggleTheme,
  openSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: PageId) => {
    navigateTo(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Editorial Announcement Bar */}
      <div className="bg-forest-950 text-cream-200 text-xs py-1.5 px-4 border-b border-forest-900/60 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-widest text-[11px] uppercase">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <Sparkles size={12} />
              LUXURY TIMBER × AFRICAN NATURE × MODERN ARCHITECTURE
            </span>
            <span className="text-forest-400">•</span>
            <span className="text-cream-300">Kiln-Dried Hardwoods & Structural Softwoods</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-cream-300">
              <ShieldCheck size={13} className="text-amber-400" />
              100% Certified Sustainable Concessions
            </span>
            <span className="text-forest-400">•</span>
            <button 
              onClick={() => handleNav('contact')} 
              className="hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <PhoneCall size={11} />
              Direct Sawmill Depot: Dar es Salaam & Iringa
            </button>
          </div>
        </div>
      </div>

      {/* Main Glass Header */}
      <div 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'glass-header py-3 shadow-lg' 
            : 'bg-cream-50/90 dark:bg-charcoal-950/90 backdrop-blur-md py-4 sm:py-5 border-b border-charcoal-200/40 dark:border-charcoal-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <button 
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-none bg-forest-950 dark:bg-forest-900 border border-wood-500/40 flex items-center justify-center text-amber-400 shadow-md group-hover:border-amber-400 transition-all duration-300">
              <TreePine size={22} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div>
              <div className="font-display tracking-[0.2em] text-base sm:text-lg font-bold text-charcoal-900 dark:text-cream-50 uppercase leading-none">
                KISWAGA
              </div>
              <div className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] text-wood-600 dark:text-wood-400 font-semibold uppercase mt-0.5">
                TIMBER HOUSE
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* Home */}
            <button
              onClick={() => handleNav('home')}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                currentPage === 'home' 
                  ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400' 
                  : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
              }`}
            >
              Home
            </button>

            {/* Company Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNav('about')}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                  ['about', 'our-story', 'mission-vision', 'team', 'why-choose-us'].includes(currentPage)
                    ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                    : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
                }`}
              >
                About Us
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'about' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-reveal z-50">
                  <div className="bg-cream-50 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl p-2">
                    <button
                      onClick={() => handleNav('about')}
                      className="w-full text-left px-3 py-2.5 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between"
                    >
                      <span>Overview & Heritage</span>
                      <ArrowUpRight size={13} className="text-charcoal-400" />
                    </button>
                    <button
                      onClick={() => handleNav('our-story')}
                      className="w-full text-left px-3 py-2.5 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between"
                    >
                      <span>Our Story & Timeline</span>
                      <ArrowUpRight size={13} className="text-charcoal-400" />
                    </button>
                    <button
                      onClick={() => handleNav('mission-vision')}
                      className="w-full text-left px-3 py-2.5 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between"
                    >
                      <span>Mission & Vision</span>
                      <ArrowUpRight size={13} className="text-charcoal-400" />
                    </button>
                    <button
                      onClick={() => handleNav('team')}
                      className="w-full text-left px-3 py-2.5 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between"
                    >
                      <span>Master Sawyers & Team</span>
                      <ArrowUpRight size={13} className="text-charcoal-400" />
                    </button>
                    <button
                      onClick={() => handleNav('why-choose-us')}
                      className="w-full text-left px-3 py-2.5 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between border-t border-charcoal-200 dark:border-charcoal-800 mt-1 pt-2"
                    >
                      <span className="font-semibold text-wood-700 dark:text-amber-400">Why Choose Kiswaga</span>
                      <ArrowUpRight size={13} className="text-amber-500" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNav('products')}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                  ['products', 'timber-types', 'hardwood-timber', 'softwood-timber', 'wood-products', 'custom-orders'].includes(currentPage)
                    ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                    : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
                }`}
              >
                Products
                <span className="text-[10px] text-wood-500 lowercase">(Bidhaa)</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'products' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'products' && (
                <div className="absolute top-full left-0 w-72 pt-2 animate-reveal z-50">
                  <div className="bg-cream-50 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl p-2">
                    <button
                      onClick={() => handleNav('products')}
                      className="w-full text-left px-3 py-2.5 text-xs font-semibold text-wood-700 dark:text-amber-400 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 transition-colors flex items-center justify-between border-b border-charcoal-200 dark:border-charcoal-800 pb-2 mb-1"
                    >
                      <span>Complete Product Catalog</span>
                      <ArrowUpRight size={13} />
                    </button>
                    <button
                      onClick={() => handleNav('timber-types')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors flex items-center justify-between"
                    >
                      <span>Timber & Wood Types (Aina za Mbao)</span>
                      <span className="text-[10px] bg-wood-100 dark:bg-wood-950 text-wood-800 dark:text-wood-300 px-1.5 py-0.5 font-mono">8 Types</span>
                    </button>
                    <button
                      onClick={() => handleNav('hardwood-timber')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Hardwood Timber (Mninga, Mkangazi)
                    </button>
                    <button
                      onClick={() => handleNav('softwood-timber')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Softwood Timber (Pine, Cypress, Cedar)
                    </button>
                    <button
                      onClick={() => handleNav('wood-products')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Value-Added Wood Products
                    </button>
                    <button
                      onClick={() => handleNav('custom-orders')}
                      className="w-full text-left px-3 py-2.5 text-xs font-semibold text-forest-700 dark:text-forest-400 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 transition-colors flex items-center justify-between border-t border-charcoal-200 dark:border-charcoal-800 mt-1 pt-2"
                    >
                      <span>Custom Cut Wood Orders</span>
                      <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold">Bespoke</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNav('services')}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                  ['services', 'timber-processing', 'wood-cutting', 'furniture-carpentry', 'bulk-wholesale'].includes(currentPage)
                    ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                    : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
                }`}
              >
                Services
                <span className="text-[10px] text-wood-500 lowercase">(Huduma)</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 w-72 pt-2 animate-reveal z-50">
                  <div className="bg-cream-50 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl p-2">
                    <button
                      onClick={() => handleNav('services')}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-wood-700 dark:text-amber-400 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 transition-colors border-b border-charcoal-200 dark:border-charcoal-800 pb-2 mb-1"
                    >
                      Services Overview
                    </button>
                    <button
                      onClick={() => handleNav('timber-processing')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Industrial Processing & Kiln Drying
                    </button>
                    <button
                      onClick={() => handleNav('wood-cutting')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Precision Cutting & S4S Planing
                    </button>
                    <button
                      onClick={() => handleNav('furniture-carpentry')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Bespoke Furniture & Joinery
                    </button>
                    <button
                      onClick={() => handleNav('bulk-wholesale')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Bulk Orders & Contractor Wholesale
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Projects */}
            <button
              onClick={() => handleNav('projects')}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                ['projects', 'project-details', 'gallery'].includes(currentPage)
                  ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                  : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
              }`}
            >
              Projects
            </button>

            {/* Gallery */}
            <button
              onClick={() => handleNav('gallery')}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                currentPage === 'gallery'
                  ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                  : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
              }`}
            >
              Gallery
            </button>

            {/* Sustainability */}
            <button
              onClick={() => handleNav('sustainability')}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                ['sustainability', 'responsible-sourcing', 'quality-standards'].includes(currentPage)
                  ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                  : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
              }`}
            >
              Sustainability
            </button>

            {/* Resources (Blog & FAQ) */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('resources')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNav('blog')}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors ${
                  ['blog', 'blog-details', 'faq', 'testimonials', 'careers'].includes(currentPage)
                    ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                    : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
                }`}
              >
                Resources
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'resources' && (
                <div className="absolute top-full right-0 w-64 pt-2 animate-reveal z-50">
                  <div className="bg-cream-50 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl p-2">
                    <button
                      onClick={() => handleNav('blog')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Timber Journal & News
                    </button>
                    <button
                      onClick={() => handleNav('faq')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      FAQ (Maswali Yanayoulizwa)
                    </button>
                    <button
                      onClick={() => handleNav('testimonials')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Client Testimonials
                    </button>
                    <button
                      onClick={() => handleNav('careers')}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-charcoal-800 dark:text-cream-100 hover:bg-cream-200/60 dark:hover:bg-charcoal-800 hover:text-wood-600 transition-colors"
                    >
                      Careers & Apprenticeships
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Contact */}
            <button
              onClick={() => handleNav('contact')}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                currentPage === 'contact'
                  ? 'text-wood-600 dark:text-amber-400 border-b-2 border-wood-600 dark:border-amber-400'
                  : 'text-charcoal-800 dark:text-cream-100 hover:text-wood-600 dark:hover:text-amber-400'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Icons & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Trigger */}
            <button
              onClick={openSearch}
              className="p-2 sm:p-2.5 text-charcoal-700 dark:text-cream-200 hover:text-wood-600 dark:hover:text-amber-400 hover:bg-cream-200/50 dark:hover:bg-charcoal-800 transition-colors rounded-none"
              title="Search website (Ctrl + K)"
              aria-label="Search catalog and website"
            >
              <Search size={18} />
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 text-charcoal-700 dark:text-cream-200 hover:text-amber-500 hover:bg-cream-200/50 dark:hover:bg-charcoal-800 transition-colors rounded-none"
              title={isDark ? 'Switch to Light Wood Mode' : 'Switch to Charcoal Dark Mode'}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Get a Quote Button */}
            <button
              onClick={() => handleNav('quote')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-forest-950 dark:bg-amber-500 text-amber-400 dark:text-charcoal-950 hover:bg-forest-900 dark:hover:bg-amber-400 font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 border border-amber-400/30"
            >
              <span>Get a Quote</span>
              <span className="text-[10px] opacity-80">(Omba Bei)</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-charcoal-900 dark:text-cream-50 hover:bg-cream-200/50 dark:hover:bg-charcoal-800 transition-colors"
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-down Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream-50 dark:bg-charcoal-950 border-b border-charcoal-200 dark:border-charcoal-800 shadow-2xl max-h-[85vh] overflow-y-auto animate-reveal">
          <div className="px-4 pt-3 pb-8 space-y-1">
            <button
              onClick={() => handleNav('home')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              Home
            </button>
            <button
              onClick={() => handleNav('about')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800 flex justify-between items-center"
            >
              <span>About Us (Kuhusu Sisi)</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => handleNav('products')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800 flex justify-between items-center"
            >
              <span>Products (Bidhaa Zetu)</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => handleNav('timber-types')}
              className="w-full text-left py-2 px-6 text-xs font-medium text-wood-700 dark:text-wood-300"
            >
              → Timber & Wood Types (Aina za Mbao)
            </button>
            <button
              onClick={() => handleNav('custom-orders')}
              className="w-full text-left py-2 px-6 text-xs font-medium text-wood-700 dark:text-wood-300"
            >
              → Custom Wood Orders (Vipimo Maalum)
            </button>
            <button
              onClick={() => handleNav('services')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800 flex justify-between items-center"
            >
              <span>Services (Huduma Zetu)</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => handleNav('projects')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800 flex justify-between items-center"
            >
              <span>Projects (Miradi Yetu)</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => handleNav('gallery')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              Immersive Gallery
            </button>
            <button
              onClick={() => handleNav('sustainability')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              Sustainability & Sourcing
            </button>
            <button
              onClick={() => handleNav('blog')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              Timber Journal & Articles
            </button>
            <button
              onClick={() => handleNav('faq')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              FAQ (Maswali Yanayoulizwa)
            </button>
            <button
              onClick={() => handleNav('contact')}
              className="w-full text-left py-3 px-3 text-sm font-semibold uppercase tracking-wider text-charcoal-900 dark:text-cream-100 border-b border-cream-200 dark:border-charcoal-800"
            >
              Contact Us (Wasiliana Nasi)
            </button>
            
            <div className="pt-4 px-2">
              <button
                onClick={() => handleNav('quote')}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Request Custom Quote (Omba Bei)</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
