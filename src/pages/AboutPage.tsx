import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { ShieldCheck, Award, TreePine, Cog, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { teamList } from '../data/teamData';

interface AboutPageProps {
  navigateTo: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigateTo }) => {
  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Company Overview & Heritage"
        swahiliBadge="Kuhusu Kiswaga Timber House"
        title="Pioneering African Timber Excellence & Modern Woodcraft"
        subtitle="Where ancient forest stewardship meets 21st-century industrial precision."
        description="Established as a premier integrated timber enterprise in Tanzania, Kiswaga Timber House operates certified forest concessions, modern computerized sawmills, scientific thermal curing kilns, and artisanal joinery studios."
        bgImage="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <>
            <button onClick={() => navigateTo('our-story')} className="btn-gold text-xs px-6 py-3.5">
              <span>Read Our Heritage Timeline</span>
              <ArrowRight size={14} />
            </button>
            <button onClick={() => navigateTo('team')} className="btn-outline text-xs px-6 py-3.5">
              <span>Meet the Master Sawyers</span>
            </button>
          </>
        }
      />

      {/* 4 Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-12">
          <span className="badge-swahili">Nguzo Zetu za Msingi</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            The Four Pillars of Kiswaga Timber House
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every cubic meter of lumber we supply is governed by unyielding commitments to nature, precision, durability, and generational integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
            <div className="p-3 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 w-fit border border-forest-600/30">
              <TreePine size={24} />
            </div>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
              1. 100% Legal Concessions
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
              We exclusively harvest mature timber from licensed TFS concessions under selective quota logging, replanting 10 native trees for every harvested trunk.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
            <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
              <Cog size={24} />
            </div>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
              2. Scientific Thermal Kilns
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
              Our 120m³ computerized steam kilns reduce moisture content to 10%–12%, relieving cell stress and eliminating future warping or cupping.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
            <div className="p-3 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 w-fit border border-amber-500/30">
              <Award size={24} />
            </div>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
              3. ±0.5mm S4S Precision
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
              Precision multi-spindle planer molders ensure four-sided true squareness, consistent thickness, and mirror-smooth surfaces ready for immediate joinery.
            </p>
          </div>

          <div className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
            <div className="p-3 bg-cream-200 dark:bg-charcoal-800 text-charcoal-900 dark:text-cream-100 w-fit border border-charcoal-300 dark:border-charcoal-700">
              <HeartHandshake size={24} />
            </div>
            <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
              4. Master Artisanal Joinery
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
              Our master carpentry guild handcrafts bespoke live-edge dining tables, boardroom suites, and architectural fittings with multi-generational warranties.
            </p>
          </div>

        </div>
      </section>

      {/* Industrial Facilities & Sawmill Visual Spread */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-card p-8 lg:p-12 border border-charcoal-200 dark:border-charcoal-800">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Miundombinu ya Kisasa</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Direct Sawmill Infrastructure in Dar es Salaam & Iringa
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Our operations span heavy primary breakdown mills in the timber-rich highlands of Iringa and an expansive distribution & precision finish depot in Dar es Salaam.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span><strong>High-Capacity Automated Saw Lines:</strong> Processing over 1,500m³ of certified round logs monthly.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Vacuum Pressure Autoclaves:</strong> Industrial CCA & eco-boron chemical impregnation chambers.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Dedicated Flatbed Delivery Fleet:</strong> Direct job-site crane offloading across East Africa.</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('timber-processing')}
              className="btn-wood text-xs px-6 py-3"
            >
              <span>Explore Sawmill Capabilities</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80"
              alt="Sawmill band saw cutting timber"
              className="w-full h-48 sm:h-56 object-cover border border-charcoal-300 dark:border-charcoal-700"
            />
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
              alt="Kiln dried timber stacking"
              className="w-full h-48 sm:h-56 object-cover border border-charcoal-300 dark:border-charcoal-700"
            />
            <img
              src="https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=800&q=80"
              alt="Carpentry workshop joinery"
              className="w-full h-48 sm:h-56 object-cover border border-charcoal-300 dark:border-charcoal-700"
            />
            <img
              src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80"
              alt="Finished live edge timber furniture"
              className="w-full h-48 sm:h-56 object-cover border border-charcoal-300 dark:border-charcoal-700"
            />
          </div>

        </div>
      </section>

      {/* Meet Team Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="badge-swahili">Uongozi na Mafundi Wetu</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              The Wood Technologists & Master Sawyers Behind Kiswaga
            </h2>
          </div>
          <button
            onClick={() => navigateTo('team')}
            className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>View Full Team</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamList.map(member => (
            <div key={member.id} className="glass-card overflow-hidden border border-charcoal-200 dark:border-charcoal-800">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-64 object-cover object-top"
              />
              <div className="p-5 space-y-2">
                <span className="text-[10px] uppercase font-bold text-amber-500 block">
                  {member.experienceYears}+ Years Wood Experience
                </span>
                <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  {member.name}
                </h3>
                <span className="text-xs text-wood-600 dark:text-wood-400 block font-medium">
                  {member.role}
                </span>
                <p className="text-[11px] text-charcoal-600 dark:text-cream-300 font-light line-clamp-3">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
