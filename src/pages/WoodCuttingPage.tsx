import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { Scissors, Ruler, CheckCircle2, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { servicesList } from '../data/servicesData';

interface WoodCuttingPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const WoodCuttingPage: React.FC<WoodCuttingPageProps> = ({ navigateTo }) => {
  const service = servicesList.find(s => s.id === 'wood-cutting') || servicesList[1];

  const profileTypes = [
    { name: 'S4S Planed on 4 Sides', desc: 'Square, true 90-degree corners, flat faces, and uniform thickness across all boards.' },
    { name: 'Tongue & Groove (T&G)', desc: 'Micro V-joint and center-groove profiles for flush architectural ceilings and floors.' },
    { name: 'Shiplap Weatherboard', desc: 'Overlap rebate joint for exterior facade rainscreen cladding and aromatic cedar walls.' },
    { name: 'Custom Radius & Bullnose', desc: 'Curved edge nosings for stair treads, window sills, and tabletop perimeters.' }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Precision Planing & Dimensional Sizing"
        swahiliBadge="Ukataji na Upigaji Randa wa Kisasa"
        title="Precision Wood Sizing, 4-Sided Planing (S4S) & Architectural Profiles"
        subtitle="Millimeter accuracy (±0.3mm) with high-speed multi-spindle planer molders."
        description="Our machine shop transforms rough sawn boards into silky smooth, true architectural lumber. From custom dimension timber schedules to intricate tongue-and-groove and shiplap profiles."
        bgImage="https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Services', pageId: 'services' },
          { label: 'Wood Cutting & Sizing' }
        ]}
      />

      {/* Profiling Showcase Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Aina za Upigaji Randa</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Standard & Custom Molding Profiles
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Milled with carbide German tooling to ensure zero tear-out on delicate hardwood fibers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profileTypes.map(p => (
            <div key={p.name} className="glass-card p-6 space-y-3 border border-charcoal-200 dark:border-charcoal-800">
              <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
                <Scissors size={20} />
              </div>
              <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {p.name}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Machinery & Process Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Usahihi wa Kiwango cha Juu</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Multi-Spindle Gang Saws & Planer Molders
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              We operate industrial Weinig-standard multi-head molders that plane the top, bottom, and both edges simultaneously in a single pass. This guarantees absolute parallel faces and eliminates the tapered thicknesses common in manual carpentry.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span><strong>Planing Squareness:</strong> 90° ±0.1° across all structural faces.</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Linear Sizing Tolerance:</strong> Within ±0.3mm for seamless pre-fabricated framing.</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Job-Site Batch Tagging:</strong> Labeled and bundled per construction zone.</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('custom-orders')}
              className="btn-gold text-xs px-6 py-3.5"
            >
              <span>Submit Custom Sizing List</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-charcoal-300 dark:border-charcoal-700 overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"
                alt="Wood cutting machine and planed timber"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl font-serif font-bold text-cream-50">
            Have a Complex Architectural Cut Schedule?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Upload your cutting list or project bill of quantities. We calculate wood yield optimizations and provide fixed batch delivery schedules.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-8 py-3.5">
              <span>Request Cutting Schedule Quote</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
