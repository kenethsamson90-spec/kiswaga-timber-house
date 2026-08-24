import React, { useState } from 'react';
import { Sparkles, Shield, ArrowRight, Layers, Ruler, CheckCircle2 } from 'lucide-react';
import { timberSpeciesList } from '../../data/timberData';
import { PageId } from '../../types';

interface TimberShowcaseProps {
  navigateTo?: (page: PageId, params?: Record<string, string>) => void;
}

export const TimberShowcase: React.FC<TimberShowcaseProps> = ({ navigateTo }) => {
  const [selectedId, setSelectedId] = useState<string>('mninga');

  const selectedSpecies = timberSpeciesList.find(s => s.id === selectedId) || timberSpeciesList[0];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="badge-swahili">Aina za Mbao Zetu</span>
            <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
              Interactive Catalog
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-charcoal-900 dark:text-cream-50 font-semibold">
            Explore Our Indigenous & Structural Timbers
          </h3>
        </div>
        <p className="text-xs text-charcoal-500 dark:text-cream-300 font-light max-w-sm">
          Select any timber species to examine its natural grain pattern, Janka hardness scale, and recommended architectural applications.
        </p>
      </div>

      {/* Horizontal Species Selection Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {timberSpeciesList.map(species => (
          <button
            key={species.id}
            onClick={() => setSelectedId(species.id)}
            className={`px-4 py-3 text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all border flex items-center gap-2 ${
              selectedId === species.id
                ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 border-amber-400 shadow-md'
                : 'bg-cream-100 dark:bg-charcoal-900 text-charcoal-700 dark:text-cream-300 border-charcoal-200 dark:border-charcoal-800 hover:bg-cream-200'
            }`}
          >
            <span>{species.name.split('(')[0]}</span>
            <span className="text-[10px] opacity-75 font-mono">({species.category})</span>
          </button>
        ))}
      </div>

      {/* Main Spec Matrix & Visual Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 glass-card p-6 sm:p-8 lg:p-10 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl">
        
        {/* Left Column: Image & Texture Zoom (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative h-[300px] sm:h-[380px] overflow-hidden border border-charcoal-200 dark:border-charcoal-700 group">
            <img
              src={selectedSpecies.image}
              alt={selectedSpecies.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
            
            <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3.5 py-1.5 border border-wood-500/40 text-amber-400 text-xs font-mono font-bold">
              {selectedSpecies.botanicalName}
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs uppercase tracking-widest font-bold text-amber-400">
                {selectedSpecies.swahiliName}
              </span>
              <h4 className="text-xl font-serif font-bold text-cream-50">
                {selectedSpecies.name}
              </h4>
            </div>
          </div>

          {/* Grain Texture Strip */}
          <div className="p-4 bg-cream-100/70 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
                Grain Figure & Color Profile
              </span>
              <p className="text-xs text-charcoal-800 dark:text-cream-100 font-medium">
                {selectedSpecies.grain}
              </p>
            </div>
            <div className="w-16 h-12 shrink-0 overflow-hidden border border-wood-500/40">
              <img
                src={selectedSpecies.textureImage}
                alt="Wood grain texture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Spec Metrics & Applications (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
                Material Properties & Engineering Data
              </span>
              <h4 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50 mt-1">
                {selectedSpecies.name}
              </h4>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light mt-2 leading-relaxed">
                {selectedSpecies.description}
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              
              {/* Janka Hardness */}
              <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                  Janka Hardness
                </span>
                <span className="text-base font-mono font-bold text-wood-700 dark:text-amber-400">
                  {selectedSpecies.jankaHardness.toLocaleString()} N
                </span>
              </div>

              {/* Density */}
              <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                  Kiln Density
                </span>
                <span className="text-base font-mono font-bold text-wood-700 dark:text-amber-400">
                  {selectedSpecies.density} kg/m³
                </span>
              </div>

              {/* Workability */}
              <div className="p-3 bg-cream-100 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-charcoal-500 dark:text-charcoal-400 block">
                  Workability
                </span>
                <span className="text-xs font-sans font-bold text-wood-700 dark:text-amber-400">
                  {selectedSpecies.workability}
                </span>
              </div>

            </div>

            {/* Durability Class */}
            <div className="p-3.5 bg-forest-900/10 dark:bg-forest-950/40 border border-forest-600/30 flex items-center justify-between text-xs">
              <span className="font-semibold text-forest-900 dark:text-forest-300">
                Natural Durability Rating:
              </span>
              <span className="font-bold text-amber-600 dark:text-amber-400">
                {selectedSpecies.durability}
              </span>
            </div>

            {/* Recommended Applications */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal-800 dark:text-cream-200 block">
                Recommended Architectural Applications:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedSpecies.commonUses.map(use => (
                  <div key={use} className="flex items-center gap-2 text-xs text-charcoal-700 dark:text-cream-300">
                    <CheckCircle2 size={14} className="text-amber-500 shrink-0" />
                    <span>{use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-charcoal-200 dark:border-charcoal-800">
            {navigateTo && (
              <>
                <button
                  onClick={() => navigateTo('quote', { species: selectedSpecies.name })}
                  className="btn-gold text-xs px-6 py-3"
                >
                  <span>Request Quote for {selectedSpecies.name.split('(')[0]}</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => navigateTo('timber-types')}
                  className="btn-outline text-xs px-5 py-3"
                >
                  <span>View All 8 Species</span>
                </button>
              </>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
