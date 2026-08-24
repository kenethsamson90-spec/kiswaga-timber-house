import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { servicesList } from '../data/servicesData';
import { Cog, ShieldCheck, ThermometerSnowflake, CheckCircle2, ArrowRight, Layers } from 'lucide-react';

interface TimberProcessingPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const TimberProcessingPage: React.FC<TimberProcessingPageProps> = ({ navigateTo }) => {
  const service = servicesList.find(s => s.id === 'timber-processing') || servicesList[0];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Industrial Sawmill & Kiln Drying"
        swahiliBadge="Uchakataji wa Mbao na Kiln"
        title="Industrial Timber Processing, Steam Kiln Drying & Chemical Preservation"
        subtitle="Transforming rough roundwood logs into dimensionally stable, certified lumber."
        description="Our heavy-duty sawmill lines combine laser alignment, computerized band saws, 120m³ closed-loop steam kilns, and vacuum-pressure chemical treatment autoclaves."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Services', pageId: 'services' },
          { label: 'Timber Processing' }
        ]}
      />

      {/* Industrial Machinery & Capability Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Mitambo ya Kisasa</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              The Thermodynamic Science of Kiln Curing
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Green unseasoned timber contains up to 80% moisture. If allowed to dry uncontrolled in open air, differential shrinkage creates severe cellular shear stresses—causing boards to cup, twist, and develop deep surface cracks.
            </p>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Inside our computerized kilns, temperature ramps, relative humidity levels, and steam injection are adjusted 24/7 by wood science algorithms. Moisture migrates smoothly from the log core to the perimeter, leaving the timber structurally relaxed and stabilized at <strong className="font-semibold text-wood-700 dark:text-amber-400">10%–12% moisture content</strong>.
            </p>

            <div className="p-4 bg-forest-950 text-cream-100 border border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ThermometerSnowflake size={16} />
                <span>Certified Electronic Moisture Testing</span>
              </div>
              <p className="text-[11px] text-cream-300 font-light">
                Every batch is verified across multiple core depths using electronic resistance pin meters before receiving quality dispatch certification.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="border border-charcoal-300 dark:border-charcoal-700 overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
                alt="Stacked kiln dried timber"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-cream-100 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 text-center space-y-1">
                <span className="font-mono text-2xl font-bold text-wood-700 dark:text-amber-400">120 m³</span>
                <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Kiln Batch Capacity</span>
              </div>
              <div className="p-4 bg-cream-100 dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 text-center space-y-1">
                <span className="font-mono text-2xl font-bold text-wood-700 dark:text-amber-400">±0.5 mm</span>
                <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Band Saw Kerf Accuracy</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4-Step Technical Pipeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <span className="badge-swahili">Hatua za Uchakataji</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Step-by-Step Processing Schedule
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.processSteps.map(step => (
            <div key={step.stepNumber} className="glass-card p-6 space-y-3 border border-charcoal-200 dark:border-charcoal-800">
              <span className="font-mono text-2xl font-bold text-wood-600 dark:text-amber-400">
                {step.stepNumber}
              </span>
              <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {step.title}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-cream-50">
              Request Kiln Chamber Space or Contract Sawing
            </h3>
            <p className="text-xs text-cream-300 font-light">
              Connect with our sawmill production directors for schedule availability and custom batch runs.
            </p>
          </div>
          <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-8 py-4 shrink-0">
            <span>Request Processing Quote</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
