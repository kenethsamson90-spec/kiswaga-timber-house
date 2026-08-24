import React, { useState } from 'react';
import { PageId, GalleryItem } from '../types';
import { PageHero } from '../components/common/PageHero';
import { galleryList } from '../data/galleryData';
import { LightboxModal } from '../components/interactive/LightboxModal';
import { Sparkles, Maximize2, MapPin } from 'lucide-react';

interface GalleryPageProps {
  navigateTo: (page: PageId) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Forestry',
    'Sawmill',
    'Raw Timber',
    'Fine Furniture',
    'Modern Architecture',
    'Joinery'
  ];

  const filteredItems = galleryList.filter(item =>
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const handleOpenLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const handlePrev = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNext = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Visual Archive & Photography"
        swahiliBadge="Picha za Shughuli Zetu"
        title="Immersive Visual Archive: From African Forests to Modern Architecture"
        subtitle="Curated moments of sustainable harvesting, sawmill band saws, and master woodcraft."
        description="Explore our high-resolution visual repository capturing our sustainable forest concessions, industrial kiln drying chambers, hand-planed mortise and tenons, and finished architectural achievements."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      {/* Category Tabs & Masonry Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-4">
          <div className="space-y-1">
            <span className="badge-swahili">Aina za Picha</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Curated Photographic Collection
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-md'
                    : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 hover:bg-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(idx)}
              className="relative overflow-hidden border border-charcoal-300 dark:border-charcoal-800 shadow-xl group cursor-pointer h-80 sm:h-96"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
                {item.category}
              </div>

              <div className="absolute top-4 right-4 p-2 bg-charcoal-950/80 text-cream-200 group-hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100">
                <Maximize2 size={16} />
              </div>

              <div className="absolute bottom-4 left-5 right-5 space-y-1">
                <span className="text-[11px] text-cream-300 font-mono flex items-center gap-1">
                  <MapPin size={11} className="text-wood-400" />
                  {item.location}
                </span>
                <h3 className="text-base font-serif font-bold text-cream-50 leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <LightboxModal
          item={filteredItems[activeLightboxIndex]}
          onClose={handleCloseLightbox}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

    </div>
  );
};
