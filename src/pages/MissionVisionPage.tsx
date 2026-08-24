import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { Compass, Eye, ShieldCheck, TreePine, Sparkles, Scale, CheckCircle2, ArrowRight } from 'lucide-react';

interface MissionVisionPageProps {
  navigateTo: (page: PageId) => void;
}

export const MissionVisionPage: React.FC<MissionVisionPageProps> = ({ navigateTo }) => {
  const values = [
    {
      title: 'Generational Craftsmanship',
      swahiliTitle: 'Ustadi wa Kudumu',
      desc: 'We do not build for disposable trends. We process and finish timber to endure for fifty years and beyond.',
      icon: Sparkles
    },
    {
      title: 'Ecological Stewardship',
      swahiliTitle: 'Uhifadhi wa Mazingira',
      desc: 'Selective logging quotas, 100% legal chain-of-custody, and dedicated reforestation programs.',
      icon: TreePine
    },
    {
      title: 'Scientific Precision',
      swahiliTitle: 'Usahihi wa Kisayansi',
      desc: '10%–12% stabilized moisture content verified by electronic core pin moisture analyzers.',
      icon: Compass
    },
    {
      title: 'Radical Transparency',
      swahiliTitle: 'Uwazi Katika Biashara',
      desc: 'Honest volumetric cubic meter pricing, certified timber grades, and zero hidden moisture defects.',
      icon: Scale
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Core Ethos & Purpose"
        swahiliBadge="Dira na Dhima Yetu"
        title="Mission, Vision & Core Architectural Ethos"
        subtitle="Empowering African architecture with sustainable, precision-seasoned timber."
        description="Our guiding principles align responsible forestry, technological precision sawmilling, and master craftsmanship into a sustainable timber ecosystem."
        bgImage="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'About Us', pageId: 'about' },
          { label: 'Mission & Vision' }
        ]}
      />

      {/* High-Contrast Split Section (Rule 26) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Mission Box (Forest Green Theme) */}
          <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-forest-900 text-amber-400 border border-forest-700">
                  <Compass size={28} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
                    Our Mission (Dhima Yetu)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
                    Precision Timber for Generations
                  </h3>
                </div>
              </div>

              <p className="text-sm text-cream-200 font-light leading-relaxed pt-2">
                To sustainably harvest, scientifically kiln-cure, and precision-machine indigenous African hardwoods and structural softwoods, empowering architects, developers, and homeowners to build with unyielding structural confidence, organic beauty, and ecological honor.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-forest-900">
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Eliminate warped, unstable green timber from African construction.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Replant 10 native trees for every single mature tree harvested.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Champion African hardwood heritage on the global architectural stage.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vision Box (Charcoal / Wood Theme) */}
          <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-wood-950 text-amber-400 border border-wood-700">
                  <Eye size={28} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
                    Our Vision (Dira Yetu)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
                    Africa's Premier Timber House
                  </h3>
                </div>
              </div>

              <p className="text-sm text-cream-200 font-light leading-relaxed pt-2">
                To be the most trusted, sustainable, and technologically advanced architectural timber enterprise in Africa, recognized internationally for setting the benchmark in kiln drying standards, bespoke wood craftsmanship, and regenerative forest conservation.
              </p>

              <div className="space-y-2.5 pt-4 border-t border-charcoal-800">
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>100% Zero-Waste Sawmill Operations utilizing clean biomass.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Pan-African flatbed delivery logistics with guaranteed lead times.</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-cream-200">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Nurturing the next generation of master Tanzanian wood artisans.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="badge-swahili">Maadili Yetu ya Kazi</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Our Core Values
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            The unbending commitments that shape our daily sawmill operations and client partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(val => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
                <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
                  <Icon size={22} />
                </div>
                <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 block font-mono">
                  {val.swahiliTitle}
                </span>
                <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  {val.title}
                </h3>
                <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Join Hands in Sustainable Timber Construction
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-2xl mx-auto">
            Experience the difference that certified sustainable sourcing and computerized kiln curing make for your project.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('quote')}
              className="btn-gold text-xs px-8 py-3.5"
            >
              <span>Request a Quote (Omba Bei)</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
