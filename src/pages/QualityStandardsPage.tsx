import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { ShieldCheck, Award, CheckCircle2, ThermometerSnowflake, Ruler, Truck, ArrowRight } from 'lucide-react';

interface QualityStandardsPageProps {
  navigateTo: (page: PageId) => void;
}

export const QualityStandardsPage: React.FC<QualityStandardsPageProps> = ({ navigateTo }) => {
  const qualityStages = [
    {
      step: '01',
      title: 'Log Selection & Density Audit',
      swahiliTitle: 'Uchaguzi wa Magogo Bora',
      desc: 'Visual and ultrasonic inspection of round logs to reject internal core rot, ring shakes, and fungal decay before sawing.',
      icon: ShieldCheck
    },
    {
      step: '02',
      title: 'Precision Sawing & Kerf Alignment',
      swahiliTitle: 'Ukataji wa Awali wenye Usahihi',
      desc: 'Laser-guided band saw breakdown achieving uniform green board thickness with minimal deviation.',
      icon: Ruler
    },
    {
      step: '03',
      title: 'Computerized Thermal Kiln Curing',
      swahiliTitle: 'Ukaushaji wa Kisasa (Kiln Drying)',
      desc: 'Closed-loop steam kilns reducing moisture to 10%–12%, verified by digital resistance core pin probes.',
      icon: ThermometerSnowflake
    },
    {
      step: '04',
      title: '4-Sided Planing (S4S) & Profiling',
      swahiliTitle: 'Upigaji Randa Pande Zote Nne',
      desc: 'High-speed planer molders delivering true square edges and dimensional tolerances within ±0.5mm.',
      icon: Award
    },
    {
      step: '05',
      title: 'Climate-Controlled Depot Storage',
      swahiliTitle: 'Uhifadhi Bora Kwenye Maghala',
      desc: 'Seasoned lumber is stacked on flat dunnage under covered, well-ventilated dry warehouses to prevent moisture re-absorption.',
      icon: ShieldCheck
    },
    {
      step: '06',
      title: 'End-Sealed Strapped Flatbed Dispatch',
      swahiliTitle: 'Kufungasha na Kusafirisha Salama',
      desc: 'All bundles are end-waxed to prevent checking, banded with corner edge protectors, and barcode-tagged for site delivery.',
      icon: Truck
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="6-Stage Quality Assurance"
        swahiliBadge="Viwango vya Ubora wa Mbao"
        title="Quality & Standards: The 6-Stage Sawmill Assurance Process"
        subtitle="Selection → Inspection → Processing → Sizing → Storage → Delivery."
        description="Every plank of structural lumber and custom joinery piece that leaves our facility is tested against rigorous moisture, dimensional, and stress-grading criteria."
        bgImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Quality & Standards' }
        ]}
      />

      {/* 6-Stage Quality Flow (Rule 23) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Hatua 6 za Ukaguzi wa Ubora</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            From Forest Selection to Guaranteed Site Delivery
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Our multi-tier quality gate ensures zero sub-standard lumber reaches your building site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {qualityStages.map(stage => {
            const Icon = stage.icon;
            return (
              <div key={stage.step} className="glass-card p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800 shadow-xl relative">
                <div className="flex justify-between items-center">
                  <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-3xl font-bold text-charcoal-300 dark:text-charcoal-700">
                    {stage.step}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 font-mono block">
                    {stage.swahiliTitle}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {stage.title}
                  </h3>
                </div>

                <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Moisture Testing Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl">
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Upimaji wa Unyevu</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Why We Certify 10%–12% Core Moisture Content
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              In tropical East Africa, ambient indoor humidity typically fluctuates between 55% and 75%. Timber seasoned to 10%–12% moisture reaches natural equilibrium with this environment.
            </p>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              If wood is installed at 20% moisture (typical of unkilned timber), it will inevitably shrink by up to 8mm across a wide plank as it dries, resulting in cracked plasterboard ceilings, jammed doors, and split floorboards. Our kiln certification prevents this structural disaster.
            </p>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1000&q=80"
              alt="Quality timber inspection"
              className="w-full h-80 sm:h-96 object-cover border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Request Certified Quality Timber for Your Project
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Speak with our quality assurance engineers to specify timber grades and receive batch inspection documentation.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-8 py-3.5">
              <span>Request Certified Quote</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
