import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { productsList } from '../data/productsData';
import { ShieldCheck, CheckCircle2, ArrowUpRight, ArrowRight, TreePine, Sparkles } from 'lucide-react';

interface SoftwoodTimberPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const SoftwoodTimberPage: React.FC<SoftwoodTimberPageProps> = ({ navigateTo }) => {
  const softwoodProducts = productsList.filter(p => p.category === 'Softwood Timber');

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Highland Structural Softwoods"
        swahiliBadge="Mbao Laini za Ujenzi (Softwood)"
        title="Kiln-Dried Structural Pine, Cypress & Aromatic Cedar"
        subtitle="Precision-sawn, stress-graded framing lumber and anti-termite treated timbers."
        description="Harvested from certified highland plantation forests in Tanzania, our softwood lumber undergoes scientific thermal kiln curing to eliminate warping, making it the premier choice for engineered roof trusses, rafters, brandering, and interior joinery."
        bgImage="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Products', pageId: 'products' },
          { label: 'Softwood Timber' }
        ]}
      />

      {/* Structural Softwood Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-wood-600 dark:text-amber-400 font-mono">Pinus patula</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">Kiln-Dried Roofing Pine</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Stress-graded 2x4 and 2x6 framing lumber with high flexural strength, minimal knot defects, and uniform straightness for engineered roof truss systems.
            </p>
          </div>

          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-wood-600 dark:text-amber-400 font-mono">Cupressus lusitanica</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">East African Cypress</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Clean cream-toned timber that machines to a velvet touch. Ideal for decorative wall paneling, window architraves, and interior trim.
            </p>
          </div>

          <div className="glass-card p-6 space-y-2 border border-charcoal-200 dark:border-charcoal-800">
            <span className="text-xs uppercase font-bold text-wood-600 dark:text-amber-400 font-mono">Juniperus procera</span>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">Aromatic African Cedar</h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Therapeutic cedar aroma naturally deterring moths and moisture rot. The premier wood for custom saunas, walk-in closets, and shiplap siding.
            </p>
          </div>
        </div>
      </section>

      {/* Softwood Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="badge-swahili">Orodha ya Mbao Laini</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Softwood Lumber & Framing Dimensions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {softwoodProducts.map(product => (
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

      {/* Chemical Treatment Explanation Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <span className="badge-swahili">Kinga ya Mchwa na Wadudu</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
              Pressure-Treated CCA & Boron Softwood Options
            </h3>
            <p className="text-xs text-cream-300 font-light leading-relaxed">
              For high-humidity foundations, roof battens, and exterior ground contact, our autoclave chemical impregnation forces eco-compliant preservatives deep into the wood cellular matrix for permanent anti-termite defense.
            </p>
          </div>
          <button
            onClick={() => navigateTo('timber-processing')}
            className="btn-gold text-xs px-8 py-4 shrink-0"
          >
            <span>Learn About Vacuum Preservation</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
