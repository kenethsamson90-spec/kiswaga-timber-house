import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, TreePine, Package, Wrench, FolderGit2, BookOpen, HelpCircle } from 'lucide-react';
import { PageId } from '../../types';
import { timberSpeciesList } from '../../data/timberData';
import { productsList } from '../../data/productsData';
import { servicesList } from '../../data/servicesData';
import { projectsList } from '../../data/projectsData';
import { blogArticlesList } from '../../data/blogData';
import { faqList } from '../../data/faqData';

interface SearchResultItem {
  id: string;
  title: string;
  subTitle?: string;
  category: 'Timber Species' | 'Products' | 'Services' | 'Projects' | 'Articles' | 'FAQ' | 'Page';
  pageId: PageId;
  snippet: string;
  icon: any;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigateTo: (page: PageId) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  navigateTo,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else inputRef.current?.focus();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Build searchable index
  const allSearchableItems: SearchResultItem[] = [
    // 1. Pages
    { id: 'p-home', title: 'Home', category: 'Page', pageId: 'home', snippet: 'Cinematic entry to Kiswaga Timber House, signature timber journey, and luxury timber products.', icon: TreePine },
    { id: 'p-about', title: 'About Us', category: 'Page', pageId: 'about', snippet: 'Our heritage, African forestry mastery, craftsmanship philosophy and team.', icon: TreePine },
    { id: 'p-our-story', title: 'Our Story', category: 'Page', pageId: 'our-story', snippet: 'The journey from early timber concessions to premier architectural wood powerhouse.', icon: TreePine },
    { id: 'p-mission', title: 'Mission & Vision', category: 'Page', pageId: 'mission-vision', snippet: 'Empowering African architecture with certified sustainable luxury timber.', icon: TreePine },
    { id: 'p-team', title: 'Our Team & Master Sawyers', category: 'Page', pageId: 'team', snippet: 'Meet our master sawyers, wood technologists, and senior joinery craftsmen.', icon: TreePine },
    { id: 'p-calc', title: 'Timber Volume & Board Foot Calculator', category: 'Page', pageId: 'home', snippet: 'Calculate cubic meters, board feet, and weight estimation for lumber orders.', icon: Wrench },
    { id: 'p-quote', title: 'Get a Quote (Omba Bei)', category: 'Page', pageId: 'quote', snippet: 'Request an immediate custom quote for timber beams, planks, or bespoke joinery.', icon: Package },
    { id: 'p-sustain', title: 'Sustainability & Forestry', category: 'Page', pageId: 'sustainability', snippet: '100% legal chain of custody, selective quota logging, and zero-waste sawmilling.', icon: TreePine },
    { id: 'p-quality', title: 'Quality & 6-Stage Standards', category: 'Page', pageId: 'quality-standards', snippet: 'Kiln drying moisture certification, stress grading, and preservative impregnation.', icon: TreePine },

    // 2. Timber species
    ...timberSpeciesList.map(t => ({
      id: `timber-${t.id}`,
      title: `${t.name} (${t.swahiliName})`,
      subTitle: t.botanicalName,
      category: 'Timber Species' as const,
      pageId: 'timber-types' as PageId,
      snippet: t.description,
      icon: TreePine
    })),

    // 3. Products
    ...productsList.map(p => ({
      id: `product-${p.id}`,
      title: p.title,
      subTitle: p.dimensions,
      category: 'Products' as const,
      pageId: 'products' as PageId,
      snippet: p.description,
      icon: Package
    })),

    // 4. Services
    ...servicesList.map(s => ({
      id: `service-${s.id}`,
      title: s.title,
      subTitle: s.swahiliTitle,
      category: 'Services' as const,
      pageId: s.pageId,
      snippet: s.description,
      icon: Wrench
    })),

    // 5. Projects
    ...projectsList.map(pr => ({
      id: `project-${pr.id}`,
      title: pr.title,
      subTitle: pr.location,
      category: 'Projects' as const,
      pageId: 'projects' as PageId,
      snippet: pr.challenge,
      icon: FolderGit2
    })),

    // 6. Blog
    ...blogArticlesList.map(b => ({
      id: `blog-${b.id}`,
      title: b.title,
      subTitle: b.category,
      category: 'Articles' as const,
      pageId: 'blog' as PageId,
      snippet: b.excerpt,
      icon: BookOpen
    })),

    // 7. FAQ
    ...faqList.map(f => ({
      id: `faq-${f.id}`,
      title: f.question,
      subTitle: f.questionSwahili,
      category: 'FAQ' as const,
      pageId: 'faq' as PageId,
      snippet: f.answer,
      icon: HelpCircle
    }))
  ];

  const filteredItems = allSearchableItems.filter(item => {
    const matchesQuery = 
      query === '' ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      (item.subTitle && item.subTitle.toLowerCase().includes(query.toLowerCase())) ||
      item.snippet.toLowerCase().includes(query.toLowerCase());
    
    const matchesCategory = 
      activeCategory === 'All' || item.category === activeCategory;

    return matchesQuery && matchesCategory;
  });

  const handleSelect = (item: SearchResultItem) => {
    navigateTo(item.pageId);
    onClose();
  };

  const categories = ['All', 'Timber Species', 'Products', 'Services', 'Projects', 'Articles', 'FAQ'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-charcoal-950/80 backdrop-blur-md animate-reveal">
      <div 
        className="w-full max-w-3xl bg-cream-50 dark:bg-charcoal-900 border border-charcoal-300 dark:border-charcoal-700 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-charcoal-200 dark:border-charcoal-800 flex items-center gap-3 bg-cream-100/50 dark:bg-charcoal-950">
          <Search size={22} className="text-wood-600 dark:text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search timber species, products, sawmill services, projects, FAQs..."
            className="w-full bg-transparent text-charcoal-900 dark:text-cream-50 text-base sm:text-lg focus:outline-none placeholder-charcoal-400 font-sans"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 text-charcoal-400 hover:text-charcoal-700 dark:hover:text-cream-200"
            >
              <X size={18} />
            </button>
          )}
          <button 
            onClick={onClose}
            className="px-2.5 py-1 text-xs uppercase tracking-wider font-semibold border border-charcoal-300 dark:border-charcoal-700 text-charcoal-500 dark:text-charcoal-400 hover:bg-charcoal-200 dark:hover:bg-charcoal-800"
          >
            ESC
          </button>
        </div>

        {/* Category Pills */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-charcoal-200 dark:border-charcoal-800 bg-cream-50 dark:bg-charcoal-900/90 flex items-center gap-2 overflow-x-auto text-xs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 whitespace-nowrap transition-colors rounded-none font-medium ${
                activeCategory === cat
                  ? 'bg-wood-700 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 font-semibold'
                  : 'bg-cream-200/70 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-200 hover:bg-cream-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-2.5 flex-1 divide-y divide-charcoal-100 dark:divide-charcoal-800/60">
          {filteredItems.length > 0 ? (
            filteredItems.slice(0, 15).map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  className="w-full text-left p-3.5 hover:bg-cream-200/60 dark:hover:bg-charcoal-800/70 transition-all flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-wood-100 dark:bg-wood-950/80 text-wood-700 dark:text-amber-400 mt-0.5 shrink-0 border border-wood-300/40 dark:border-wood-800">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase tracking-wider font-bold text-wood-600 dark:text-amber-400">
                          {item.category}
                        </span>
                        {item.subTitle && (
                          <>
                            <span className="text-charcoal-400">•</span>
                            <span className="text-xs text-charcoal-500 dark:text-charcoal-400 font-mono">
                              {item.subTitle}
                            </span>
                          </>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-charcoal-900 dark:text-cream-100 group-hover:text-wood-600 dark:group-hover:text-amber-300 transition-colors mt-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-charcoal-600 dark:text-cream-300 line-clamp-2 mt-1 font-light">
                        {item.snippet}
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-charcoal-400 group-hover:text-wood-600 dark:group-hover:text-amber-400 group-hover:translate-x-1 transition-all shrink-0 mt-2" />
                </button>
              );
            })
          ) : (
            <div className="py-12 text-center space-y-3">
              <TreePine size={36} className="mx-auto text-charcoal-400 dark:text-charcoal-600" />
              <p className="text-base font-serif text-charcoal-800 dark:text-cream-200">
                No matching timber or records found for "{query}".
              </p>
              <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
                Try searching for specific timber like "Mninga", "Mahogany", "Pine", "Decking", "Kiln Drying", or "Calculator".
              </p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border-t border-charcoal-200 dark:border-charcoal-800 flex justify-between items-center text-[11px] text-charcoal-500 dark:text-charcoal-400 px-6">
          <span>Showing {Math.min(filteredItems.length, 15)} of {filteredItems.length} indexed results</span>
          <span className="hidden sm:inline">Use ↑ ↓ keys or click to navigate</span>
        </div>

      </div>
    </div>
  );
};
