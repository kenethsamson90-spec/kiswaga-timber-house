import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { timberSpeciesList } from '../data/timberData';
import { CheckCircle2, ArrowRight, ShieldCheck, Scale, Sparkles, Send } from 'lucide-react';

interface TimberTypesPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const TimberTypesPage: React.FC<TimberTypesPageProps> = ({ navigateTo }) => {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Hardwood' | 'Softwood'>('All');

  const filteredSpecies = timberSpeciesList.filter(s => 
    filterCategory === 'All' || s.category === filterCategory
  );

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Botanical & Material Encyclopedia"
        swahiliBadge="Aina za Mbao Zetu"
        title="Indigenous Hardwoods & Structural Softwoods Guide"
        subtitle="Botanical properties, Janka hardness scales, and architectural suitability."
        description="Explore the technical material characteristics of Tanzania and East Africa's most revered timber species—from impenetrable African Blackwood (Mpingo) and golden African Teak (Mninga) to kiln-dried highland structural pine."
        bgImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Products', pageId: 'products' },
          { label: 'Timber Types' }
        ]}
      />

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-4">
          <div className="space-y-1">
            <span className="badge-swahili">Uchaguzi wa Aina</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Select Wood Classification
            </h2>
          </div>

          <div className="flex gap-2">
            {(['All', 'Hardwood', 'Softwood'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-5 py-2.5 text-xs uppercase font-bold tracking-wider transition-all ${
                  filterCategory === cat
                    ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-md'
                    : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 hover:bg-cream-200'
                }`}
              >
                {cat === 'All' ? 'All Species (8)' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Deep Dive Grid for Each Species */}
        <div className="space-y-16">
          {filteredSpecies.map((species, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={species.id}
                id={species.id}
                className={`glass-card p-6 sm:p-10 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-12 items-center`}
              >
                {/* Visual Image & Texture */}
                <div className="w-full lg:w-1/2 space-y-4">
                  <div className="relative h-72 sm:h-96 overflow-hidden border border-charcoal-300 dark:border-charcoal-700 group">
                    <img
                      src={species.image}
                      alt={species.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
                      {species.category}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                        {species.swahiliName}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream-50">
                        {species.name}
                      </h3>
                    </div>
                  </div>

                  {/* Micro texture & Grain */}
                  <div className="p-3.5 bg-cream-100/70 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-wood-600 dark:text-amber-400">
                        Grain Figure & Natural Finish
                      </span>
                      <p className="text-xs text-charcoal-800 dark:text-cream-200 font-medium">
                        {species.grain}
                      </p>
                    </div>
                    <div className="w-16 h-12 shrink-0 overflow-hidden border border-wood-500/40">
                      <img src={species.textureImage} alt="Wood Grain" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>

                {/* Technical Specs */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-wood-600 dark:text-amber-400">
                        {species.botanicalName}
                      </span>
                      <span className="text-charcoal-400">•</span>
                      <span className="text-xs font-medium text-forest-700 dark:text-forest-300">
                        {species.durability}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                      {species.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
                      {species.description}
                    </p>
                  </div>

                  {/* 3 Metric Badges */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                        Janka Hardness
                      </span>
                      <span className="text-sm sm:text-base font-mono font-bold text-wood-700 dark:text-amber-400">
                        {species.jankaHardness.toLocaleString()} N
                      </span>
                    </div>

                    <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                        Density
                      </span>
                      <span className="text-sm sm:text-base font-mono font-bold text-wood-700 dark:text-amber-400">
                        {species.density} kg/m³
                      </span>
                    </div>

                    <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                        Moisture Equil.
                      </span>
                      <span className="text-xs font-mono font-bold text-wood-700 dark:text-amber-400">
                        {species.moistureEquilibrium}
                      </span>
                    </div>
                  </div>

                  {/* Applications */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-800 dark:text-cream-200 block">
                      Recommended Architectural Uses:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {species.commonUses.map(use => (
                        <div key={use} className="flex items-center gap-2 text-xs text-charcoal-700 dark:text-cream-300">
                          <CheckCircle2 size={13} className="text-amber-500 shrink-0" />
                          <span>{use}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => navigateTo('quote', { species: species.name })}
                      className="btn-gold text-xs px-6 py-3 flex items-center gap-2"
                    >
                      <Send size={14} />
                      <span>Request Quote for {species.name.split('(')[0]}</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </section>

    </div>
  );
};
