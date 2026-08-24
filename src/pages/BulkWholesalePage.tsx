import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { Truck, ShieldCheck, FileCheck, Layers, ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

interface BulkWholesalePageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const BulkWholesalePage: React.FC<BulkWholesalePageProps> = ({ navigateTo }) => {
  const contractorBenefits = [
    {
      title: 'Dedicated Mill Production Runs',
      swahiliTitle: 'Mgao Maalum wa Uzalishaji',
      desc: 'Lock in dedicated band saw production lines and reserve 120m³ kiln chambers to ensure single-origin consistency across your entire project schedule.'
    },
    {
      title: 'Phased Job-Site Flatbed Delivery',
      swahiliTitle: 'Usafirishaji kwa Awamu za Ujenzi',
      desc: 'Deliveries arrive synchronized with your structural milestones, unloaded directly on site via hydraulic crane trucks to prevent site clutter.'
    },
    {
      title: 'Full TFS Permitting & Phytosanitary Clearance',
      swahiliTitle: 'Vibali Halali vya Serikali (TFS)',
      desc: 'Every truckload is accompanied by official Tanzania Forest Services transport documentation, stress-grading tallies, and export fumigation certificates.'
    },
    {
      title: 'Tiered Wholesale Volume Discounts',
      swahiliTitle: 'Punguzo Kubwa la Bei ya Jumla',
      desc: 'Aggressive volume discounts for orders exceeding 20m³, 50m³, or multi-container export contracts with price lock guarantees for 90 days.'
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Contractor & Exporter Commercial Portal"
        swahiliBadge="Ugavi wa Jumla kwa Miradi Mikubwa"
        title="Commercial Wholesale Timber & Multi-Truck Logistics"
        subtitle="Direct-from-sawmill supply contracts for real estate developers and civil contractors."
        description="We supply large-scale construction enterprises with certified kiln-dried framing lumber, vacuum-treated structural eucalyptus, and export-ready containerized hardwood bundles across East Africa."
        bgImage="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Services', pageId: 'services' },
          { label: 'Bulk Orders / Wholesale' }
        ]}
      />

      {/* Contractor Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Faida kwa Wakandarasi</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Engineered for Commercial Construction Reliability
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            We eliminate project delays by guaranteeing batch dimensional consistency, zero green-wood shrinkage, and punctual flatbed offloading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contractorBenefits.map(b => (
            <div key={b.title} className="glass-card p-6 space-y-3 border border-charcoal-200 dark:border-charcoal-800">
              <div className="p-3 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 w-fit border border-forest-600/30">
                <Truck size={22} />
              </div>
              <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 font-mono block">
                {b.swahiliTitle}
              </span>
              <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {b.title}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial BOQ Submission Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl space-y-6">
          <div className="space-y-2 text-center border-b border-charcoal-200 dark:border-charcoal-800 pb-6">
            <span className="badge-swahili">Tuma Orodha ya Vifaa (BOQ)</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Submit Your Bill of Quantities (BOQ)
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Our commercial estimating engineers review structural lumber schedules and prepare complete cost-optimized volume proposals within 24 hours.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal-800 dark:text-cream-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>Dedicated Commercial Account Manager</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>Formal TBS / SABS Stress-Grading Certification</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>TFS Movement Permits & Inspection Clearance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>Credit Terms Available for Approved Contractors</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => navigateTo('quote')}
                className="btn-gold w-full text-xs py-4 flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Request Wholesale Commercial Quotation (Omba Bei ya Jumla)</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
