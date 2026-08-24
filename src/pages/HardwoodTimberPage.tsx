import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { productsList } from '../data/productsData';
import { ShieldCheck, CheckCircle2, ArrowUpRight, ArrowRight, Layers, Sparkles } from 'lucide-react';

interface HardwoodTimberPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const HardwoodTimberPage: React.FC<HardwoodTimberPageProps> = ({ navigateTo }) => {
  const hardwoodProducts = productsList.filter(p => p.category === 'Hardwood Timber');

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Class 1 & Class 2 Heavy Hardwoods"
        swahiliBadge="Mbao Ngumu za Asili (Hardwood)"
        title="Indigenous African Hardwood: Mninga, Mahogany & Heavy Structural Timber"
        subtitle="Unmatched durability, dense load-bearing capacity, and radiant natural luster."
        description="Our hardwood lumber is harvested from certified sustainable concessions in Tanzania and scientifically kiln-dried to eliminate insect infestation and moisture movement."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Products', pageId: 'products' },
          { label: 'Hardwood Timber' }
        ]}
      />

      {/* Overview Specs Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-amber-500 font-mono">Pterocarpus angolensis</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">African Teak (Mninga)</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Class 1 durability, natural resistance to termites and rot, ideal for luxury exterior pergolas, decking, and executive joinery.
            </p>
          </div>

          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-amber-500 font-mono">Khaya anthotheca</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">African Mahogany (Mkangazi)</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Rich ribbon-curl figure and deep wine-amber patina. The gold standard for architectural entrance doors, staircases, and heirloom cabinetry.
            </p>
          </div>

          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-amber-500 font-mono">Eucalyptus grandis</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">Structural Hardwood Beams</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              High modulus of rupture and load-bearing strength. Vacuum-pressure treated for heavy civil construction, bridge timbers, and scaffolding.
            </p>
          </div>
        </div>
      </section>

      {/* Hardwood Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="badge-swahili">Orodha ya Mbao Ngumu</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Hardwood Products & Standard Structural Sizes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hardwoodProducts.map(product => (
            <div key={product.id} className="glass-card flex flex-col sm:flex-row overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-xl group">
              <div className="sm:w-2/5 relative h-64 sm:h-auto overflow-hidden bg-charcoal-950">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/40">
                  {product.grade}
                </div>
              </div>
              
              <div className="sm:w-3/5 p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400">
                    {product.species}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {product.title}
                  </h3>
                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light line-clamp-2">
                    {product.description}
                  </p>
                  <div className="text-[11px] font-mono text-charcoal-700 dark:text-cream-200 pt-1">
                    Dim: {product.dimensions} • {product.moistureContent}
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('quote', { species: product.species, dimensions: product.dimensions })}
                  className="btn-gold w-full text-xs py-2.5 flex items-center justify-center gap-1.5"
                >
                  <span>Request Custom Quote</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl font-serif font-bold text-cream-50">
            Need Wholesale Hardwood Lumber Container Loads?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            We provide containerized bundling, phytosanitary export certification, and batch-tally logs for commercial contractors and exporters.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('bulk-wholesale')} className="btn-gold text-xs px-8 py-3.5">
              <span>View Wholesale & Bulk Portal</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
