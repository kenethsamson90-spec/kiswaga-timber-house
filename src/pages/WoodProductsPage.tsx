import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { productsList } from '../data/productsData';
import { Sparkles, ArrowUpRight, CheckCircle2, Layers, ArrowRight } from 'lucide-react';

interface WoodProductsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const WoodProductsPage: React.FC<WoodProductsPageProps> = ({ navigateTo }) => {
  const woodProducts = productsList.filter(p => p.category === 'Wood Products');

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Architectural Milled Products"
        swahiliBadge="Bidhaa za Mbao za Thamani ya Juu"
        title="Value-Added Wood Products: Flooring, Decking & Live-Edge Slabs"
        subtitle="Milled with German precision tooling for seamless architectural installations."
        description="Explore our range of precision-milled timber products: micro-beveled solid hardwood flooring, heavy-duty ribbed decking, interlocking V-joint ceiling linings, and single-slab live-edge dining centerpieces."
        bgImage="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Products', pageId: 'products' },
          { label: 'Wood Products' }
        ]}
      />

      {/* Product Categories Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="badge-swahili">Aina za Bidhaa Zilizochakatwa</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Engineered for Luxury Living & Architectural Mastery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {woodProducts.map(product => (
            <div key={product.id} className="glass-card flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-xl group">
              <div className="relative h-72 overflow-hidden bg-charcoal-950">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-charcoal-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/40">
                  {product.grade}
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                    {product.species}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-cream-50 mt-0.5">
                    {product.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                    {product.description}
                  </p>

                  <div className="p-3 bg-cream-100/70 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-[11px] font-mono space-y-1">
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Dimensions:</span>
                      <span className="font-bold text-charcoal-900 dark:text-cream-100">{product.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Moisture Spec:</span>
                      <span className="font-bold text-forest-700 dark:text-forest-400">{product.moistureContent}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block">
                      Architectural Features:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] text-charcoal-700 dark:text-cream-300">
                      {product.features.map(f => (
                        <div key={f} className="flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-amber-500 shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-charcoal-200 dark:border-charcoal-800">
                  <button
                    onClick={() => navigateTo('quote', { species: product.species, dimensions: product.dimensions })}
                    className="btn-gold w-full text-xs py-3 flex items-center justify-center gap-1.5"
                  >
                    <span>Request Quotation (Omba Bei)</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 text-center space-y-4">
          <h3 className="text-2xl font-serif font-bold text-cream-50">
            Have a Specific Architectural Molding Profile in Mind?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Bring us your CAD drawings or custom wood sample. Our tooling shop grinds custom carbide profile cutters to replicate any heritage molding or contemporary profile.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('custom-orders')} className="btn-gold text-xs px-8 py-3.5">
              <span>Submit Custom Molding Request</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
