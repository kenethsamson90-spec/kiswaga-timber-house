import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { servicesList } from '../data/servicesData';
import { Cog, Scissors, Sparkles, Truck, ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ServicesPageProps {
  navigateTo: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ navigateTo }) => {
  const serviceIcons = [Cog, Scissors, Sparkles, Truck];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Industrial Milling & Artisanal Mastery"
        swahiliBadge="Huduma Zetu za Kisasa"
        title="Comprehensive Timber Processing, Precision Milling & Master Carpentry"
        subtitle="End-to-end capabilities from green log breakdown to architectural joinery."
        description="Explore our four specialized industrial and artisanal service divisions: heavy sawmilling and scientific thermal curing kilns, precision 4-sided profiling, bespoke live-edge furniture joinery, and wholesale container logistics."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-6 py-3.5">
            <span>Request Service Quotation</span>
            <ArrowRight size={14} />
          </button>
        }
      />

      {/* 4 Distinct Services Grid with rich editorial blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Mgawanyo wa Huduma</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Four Specialized Timber Engineering Divisions
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every division operates with dedicated machinery, strict dimensional tolerances, and certified quality managers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {servicesList.map((service, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            return (
              <div
                key={service.id}
                className="glass-card flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-2xl group"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-charcoal-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />
                  
                  <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1.5 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
                    DIVISION 0{idx + 1}
                  </div>

                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                      {service.swahiliTitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream-50 mt-0.5">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-300 font-light leading-relaxed">
                      {service.description}
                    </p>

                    <div className="p-3.5 bg-cream-100/70 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-[11px] font-mono space-y-1">
                      <div className="text-wood-700 dark:text-amber-400 font-bold">
                        Tolerance Standard: {service.tolerances}
                      </div>
                      <div className="text-charcoal-600 dark:text-cream-400">
                        Turnaround: {service.turnaround}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block">
                        Process Highlights:
                      </span>
                      <div className="space-y-1.5 text-xs text-charcoal-700 dark:text-cream-300">
                        {service.processSteps.slice(0, 2).map(st => (
                          <div key={st.stepNumber} className="flex items-start gap-2">
                            <span className="text-amber-500 font-bold font-mono">{st.stepNumber}.</span>
                            <span><strong>{st.title}:</strong> {st.description.slice(0, 75)}...</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between">
                    <button
                      onClick={() => navigateTo(service.pageId)}
                      className="btn-gold text-xs px-6 py-3 flex items-center gap-1.5"
                    >
                      <span>Explore {service.title.split('&')[0]} Specs</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Direct Sawmill Booking Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-cream-50">
              Need Contract Sawmilling or Dedicated Kiln Chamber Booking?
            </h3>
            <p className="text-xs text-cream-300 font-light">
              We reserve dedicated 120m³ steam kiln cycles and multi-rip sawmill runs for large commercial construction contractors.
            </p>
          </div>
          <button
            onClick={() => navigateTo('contact')}
            className="btn-gold text-xs px-8 py-4 shrink-0"
          >
            <span>Book Mill Time with Operations Desk</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
