import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { ShieldCheck, MapPin, QrCode, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

interface ResponsibleSourcingPageProps {
  navigateTo: (page: PageId) => void;
}

export const ResponsibleSourcingPage: React.FC<ResponsibleSourcingPageProps> = ({ navigateTo }) => {
  const sourcingStages = [
    {
      step: '01',
      title: 'GPS Concession Mapping & Girth Certification',
      swahiliTitle: 'Upimaji wa GPS na Kuhakiki Mzunguko wa Mti',
      desc: 'Only trees exceeding legal minimum breast-height diameter (DBH) thresholds are mapped and certified for selective harvest.'
    },
    {
      step: '02',
      title: 'TFS Permitting & Barcode Tagging',
      swahiliTitle: 'Vibali vya TFS na Kuweka Lebo ya Barcode',
      desc: 'Each harvested log is tagged with an indelible barcode linking it to its exact forest concession coordinates and legal government transit permit.'
    },
    {
      step: '03',
      title: 'Community Forestry Revenue Sharing',
      swahiliTitle: 'Ushirikishwaji na Mgawanyo wa Mapato kwa Jamii',
      desc: 'We partner directly with local highland village councils, investing in local schools, clean water wells, and community nursery seedlings.'
    },
    {
      step: '04',
      title: 'End-to-End Chain of Custody Audit',
      swahiliTitle: 'Ufuatiliaji Kamili Hadi Kwenye Ujenzi',
      desc: 'From forest log landing to the finished planed beam on your construction site, every piece maintains documented origin traceability.'
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Ethical Concessions & Traceability"
        swahiliBadge="Uvunaji Halali na Ufuatiliaji wa Mbao"
        title="Forestry & Responsible Sourcing: 100% Legal Chain of Custody"
        subtitle="Tree-to-timber transparency, TFS compliance, and community partnerships."
        description="We believe that true luxury timber begins with absolute transparency. Learn how our selective harvesting quotas, GPS tree tagging, and government permits protect African natural heritage."
        bgImage="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Sustainability', pageId: 'sustainability' },
          { label: 'Responsible Sourcing' }
        ]}
      />

      {/* Sourcing Pipeline Diagram Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Hatua za Ufuatiliaji</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Our 4-Stage Ethical Chain of Custody
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every log is traceable back to its GPS forest concession coordinates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sourcingStages.map(s => (
            <div key={s.step} className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
              <div className="flex justify-between items-center">
                <span className="font-mono text-2xl font-bold text-wood-600 dark:text-amber-400">
                  {s.step}
                </span>
                <ShieldCheck size={20} className="text-amber-500" />
              </div>
              <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {s.title}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TFS Legal Compliance Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 space-y-6 shadow-2xl">
          <div className="flex items-center gap-3">
            <ShieldCheck size={32} className="text-amber-400" />
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
                Official Compliance
              </span>
              <h3 className="text-2xl font-serif font-bold text-cream-50">
                Tanzania Forest Services (TFS) Licensed Processor
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-cream-200 font-light leading-relaxed">
            Kiswaga Timber House maintains active licensed sawmilling concessions, transit passes, and harvesting permits issued by Tanzania Forest Services (TFS). We do not buy or process untagged timber from unverified third-party sources.
          </p>

          <div className="pt-4 border-t border-forest-900 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-amber-400">
              Verified Legal Supply Guarantee
            </span>
            <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-6 py-2.5">
              <span>Request Sourcing Verification</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
