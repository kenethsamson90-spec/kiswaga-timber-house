import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { faqList } from '../data/faqData';
import { Search, ChevronDown, HelpCircle, ArrowRight, Send } from 'lucide-react';

interface FaqPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ navigateTo }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<string[]>([faqList[0].id]);

  const categories = [
    'All',
    'Timber & Species',
    'Orders & Sizing',
    'Quality & Kiln Drying',
    'Delivery & Logistics',
    'Custom Carpentry'
  ];

  const filteredFaqs = faqList.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.questionSwahili.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Frequently Asked Questions"
        swahiliBadge="Maswali Yanayoulizwa Mara kwa Mara"
        title="Everything You Need to Know About Timber Sizing, Kiln Drying & Delivery"
        subtitle="Clear answers on moisture content, pricing formulas, and custom sawmill cuts."
        description="Have a question about timber grades, moisture equilibrium, transport permits, or custom live-edge tables? Browse our comprehensive FAQ repository below."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Resources', pageId: 'blog' },
          { label: 'FAQ' }
        ]}
      />

      {/* Search & Accordions (Rule 30) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Search Bar & Category Pills */}
        <div className="glass-card p-6 border border-charcoal-200 dark:border-charcoal-800 space-y-4 shadow-xl">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions by keyword (e.g. Mninga, Moisture, Kiln, Delivery, Cubic Meters)..."
              className="luxury-input text-xs pl-10 pr-4 py-3"
            />
            <Search size={18} className="absolute left-3.5 top-3.5 text-charcoal-400" />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-sm'
                    : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 hover:bg-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map(faq => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="glass-card border border-charcoal-200 dark:border-charcoal-800 overflow-hidden transition-all shadow-md"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-cream-100/50 dark:hover:bg-charcoal-850 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-wood-600 dark:text-amber-400 font-mono">
                        {faq.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                        {faq.question}
                      </h3>
                      <p className="text-xs text-wood-700 dark:text-wood-400 font-medium">
                        {faq.questionSwahili}
                      </p>
                    </div>
                    <div className={`p-1.5 text-charcoal-500 dark:text-cream-300 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-amber-500' : ''}`}>
                      <ChevronDown size={20} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="p-6 pt-0 border-t border-charcoal-100 dark:border-charcoal-800/60 bg-cream-50/50 dark:bg-charcoal-950/50 space-y-4 text-xs text-charcoal-700 dark:text-cream-300 font-light leading-relaxed animate-reveal">
                      <p className="text-sm text-charcoal-800 dark:text-cream-200">
                        {faq.answer}
                      </p>
                      
                      <div className="p-3 bg-cream-100/80 dark:bg-charcoal-900 border-l-2 border-wood-500 text-xs italic text-charcoal-600 dark:text-cream-300 font-sans">
                        <span className="font-bold not-italic block text-wood-700 dark:text-amber-400 text-[11px] uppercase tracking-wider mb-0.5">
                          Kwa Kiswahili:
                        </span>
                        {faq.answerSwahili}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {faq.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-cream-200 dark:bg-charcoal-800 text-charcoal-600 dark:text-cream-400 px-2 py-0.5 font-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 glass-card p-8 space-y-3">
              <HelpCircle size={36} className="mx-auto text-charcoal-400" />
              <h4 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                No matching questions found for "{searchQuery}".
              </h4>
              <p className="text-xs text-charcoal-500">
                Have a specific question not listed here? Send it directly to our timber engineering desk.
              </p>
              <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-6 py-2.5 mt-2">
                <span>Ask Timber Specialist</span>
              </button>
            </div>
          )}
        </div>

      </section>

      {/* Direct Question Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Still Have Questions About Your Timber Schedule?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Our timber engineers are available by phone, WhatsApp, or in person at our Dar es Salaam and Iringa sawmill depots.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-8 py-3.5">
              <span>Contact Us Today</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
