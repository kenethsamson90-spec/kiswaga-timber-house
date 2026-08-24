import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { TreePine, Sparkles, Recycle, Sun, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface SustainabilityPageProps {
  navigateTo: (page: PageId) => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({ navigateTo }) => {
  const initiatives = [
    {
      title: 'Selective Quota Logging & Canopy Health',
      swahiliTitle: 'Uvunaji wa Kuchagua Kulingana na Viwango',
      desc: 'We never clear-cut indigenous forests. Certified foresters survey and tag only mature trees that have completed their optimal growth cycle, leaving young trees to thrive under open canopy sunlight.'
    },
    {
      title: 'Ten-For-One Reforestation Protocol',
      swahiliTitle: 'Upandaji wa Miti 10 kwa Kila Mti Uliovunwa',
      desc: 'For every mature indigenous tree harvested under our licensed concessions, we plant and nurture ten native saplings in community reforestation belts.'
    },
    {
      title: 'Zero-Waste Sawmill Offcut Utilization',
      swahiliTitle: 'Matumizi Kamili ya Mabaki ya Mbao Bila Upotevu',
      desc: '100% of the log is utilized: prime heartwood becomes architectural beams, outer slabs become furniture parts or ceiling brandering, and sawdust is compressed into clean biomass fuel.'
    },
    {
      title: 'Biomass Steam Power for Kiln Chambers',
      swahiliTitle: 'Nishati Safi ya Mabaki Kuendesha Kilns',
      desc: 'Our 120m³ steam kilns are powered by compressed sawdust biomass boilers, eliminating fossil fuel consumption and keeping our carbon footprint exceptionally low.'
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Environmental Stewardship"
        swahiliBadge="Uendelevu na Uhifadhi wa Misitu"
        title="Forest Conservation, Carbon Sequestration & Zero-Waste Sawmilling"
        subtitle="Ensuring African indigenous forests thrive for centuries to come."
        description="Solid timber is nature's ultimate carbon sink. At Kiswaga Timber House, our operations are designed to preserve biodiversity, empower forestry communities, and utilize 100% of every harvested tree."
        bgImage="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Sustainability' }]}
        actions={
          <button onClick={() => navigateTo('responsible-sourcing')} className="btn-gold text-xs px-6 py-3.5">
            <span>Learn About Responsible Sourcing</span>
            <ArrowRight size={14} />
          </button>
        }
      />

      {/* Editorial Narrative Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Heshima kwa Asili</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Why Responsibly Harvested Timber is the Most Sustainable Building Material on Earth
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Unlike steel, concrete, and aluminum which emit colossal volumes of greenhouse gases during manufacturing, growing trees actively capture atmospheric carbon dioxide ($CO_2$) and lock it into solid wood fibers.
            </p>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              When a Kiswaga Mninga beam is installed in an architectural villa, that sequestered carbon remains safely stored for centuries. Through selective harvesting and regenerative replanting, our timber operations act as a positive net-carbon ecosystem.
            </p>
          </div>

          <div className="lg:col-span-6 border border-charcoal-300 dark:border-charcoal-700 overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80"
              alt="Sunlight filtering through sustainably managed highland forest canopy"
              className="w-full h-80 sm:h-96 object-cover"
            />
          </div>

        </div>
      </section>

      {/* 4 Core Sustainable Commitments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="badge-swahili">Hatua Zetu za Vitendo</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Our Sustainable Operating Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {initiatives.map(item => (
            <div key={item.title} className="glass-card p-8 space-y-3 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
              <div className="p-3 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 w-fit border border-forest-600/30">
                <TreePine size={22} />
              </div>
              <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 font-mono block">
                {item.swahiliTitle}
              </span>
              <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {item.title}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Build Responsibly. Build with Kiswaga Certified Timber.
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Review our chain-of-custody documentation or request sustainable project certifications for green building ratings.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-8 py-3.5">
              <span>Contact Sustainability Officer</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
