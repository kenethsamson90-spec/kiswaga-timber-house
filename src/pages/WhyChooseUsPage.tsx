import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { ShieldCheck, Award, Zap, Truck, Scale, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface WhyChooseUsPageProps {
  navigateTo: (page: PageId) => void;
}

export const WhyChooseUsPage: React.FC<WhyChooseUsPageProps> = ({ navigateTo }) => {
  const advantages = [
    {
      title: 'Scientific Kiln Moisture Guarantee (10%–12%)',
      swahiliTitle: 'Uhakika wa Mbao Zilizokaushwa Kisayansi',
      description: 'Unlike ordinary lumber yards selling green, unseasoned wood that warps within months, our computer-controlled thermal kilns guarantee dimensional stability across all indoor and outdoor joinery.',
      icon: Award
    },
    {
      title: '100% Chain-of-Custody Legal Concessions',
      swahiliTitle: 'Mbao Halali kutoka Misitu Inayosimamiwa',
      description: 'We strictly operate in certified concessions under selective quota logging, providing official TFS transport permits and planting 10 native trees for every harvested trunk.',
      icon: ShieldCheck
    },
    {
      title: 'Precision S4S Tolerances within ±0.5mm',
      swahiliTitle: 'Upigaji Randa wa Kisasa wenye Usahihi Mkubwa',
      description: 'Industrial 6-spindle planer molders ensure your lumber arrives with square, true edges and mirror-smooth surfaces ready for immediate site installation with zero extra planing required.',
      icon: Zap
    },
    {
      title: 'Dedicated Job-Site Flatbed Delivery Fleet',
      swahiliTitle: 'Usafirishaji wa Moja kwa Moja Hadi Site',
      description: 'Our heavy-duty trucks equipped with hydraulic offloaders deliver straight to construction sites across Dar es Salaam, Arusha, Dodoma, Zanzibar, Mwanza, and the East African region.',
      icon: Truck
    },
    {
      title: 'Honest Cubic Meter ($m^3$) Pricing',
      swahiliTitle: 'Bei Halisi ya Mita za Ujazo Bila Ujanja',
      description: 'Transparent volume calculations with zero hidden green-wood losses or inflated tallies. What you specify is exactly what we deliver, inspected and tally-certified.',
      icon: Scale
    },
    {
      title: 'Master Artisanal Joinery & Custom Capabilities',
      swahiliTitle: 'Warsha ya Kifahari ya Useremala wa Mbao Nzima',
      description: 'From 8-meter continuous single-slab boardroom tables to custom architectural door portals, our senior joiners turn complex architectural sketches into heirloom realities.',
      icon: Sparkles
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="The Kiswaga Advantage"
        swahiliBadge="Kwanini Utuchague Sisi"
        title="Why Architects, Contractors & Homeowners Choose Kiswaga"
        subtitle="Uncompromising timber quality, precision seasoning, and absolute reliability."
        description="Discover how our integrated sawmill infrastructure, certified kiln curing, and artisanal woodworking eliminate job-site headaches and deliver lifetime architectural value."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'About Us', pageId: 'about' },
          { label: 'Why Choose Us' }
        ]}
      />

      {/* Comparison Matrix: Ordinary Yard vs Kiswaga Timber House */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Ulinganisho wa Ubora</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Ordinary Timber Yards vs. Kiswaga Timber House
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            See the structural difference between generic timber markets and our certified industrial processing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Ordinary Yard Box (Red/Charcoal Tone) */}
          <div className="p-6 sm:p-8 bg-cream-200/50 dark:bg-charcoal-900 border border-charcoal-300 dark:border-charcoal-800 space-y-5">
            <div className="space-y-1">
              <span className="text-xs uppercase font-bold tracking-widest text-red-600 dark:text-red-400 block">
                The Risks of Ordinary Timber Yards
              </span>
              <h3 className="text-xl font-serif font-bold text-charcoal-900 dark:text-cream-100">
                Generic & Green Timber Markets
              </h3>
            </div>

            <ul className="space-y-3 text-xs text-charcoal-700 dark:text-cream-300 font-light">
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✕</span>
                <span><strong>Green, Unseasoned Wood (25%–60% Moisture):</strong> Shrinks, cups, and causes doors to jam and roofs to sag.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✕</span>
                <span><strong>Inconsistent Thickness:</strong> Variations up to ±4mm across the same batch requiring heavy extra planing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✕</span>
                <span><strong>Hidden Borer & Fungus Infestation:</strong> Fresh logs unsterilized by kiln heat harboring wood-boring insects.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold">✕</span>
                <span><strong>Dubious Sourcing:</strong> Lack of legal TFS transit permits risking transport impoundment.</span>
              </li>
            </ul>
          </div>

          {/* Kiswaga Timber House Box (Forest / Gold Tone) */}
          <div className="p-6 sm:p-8 bg-forest-950 text-cream-50 border border-amber-400 shadow-2xl space-y-5 relative">
            <div className="absolute top-4 right-4 bg-amber-500 text-charcoal-950 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
              Gold Standard
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-400 block">
                The Kiswaga Timber House Standard
              </span>
              <h3 className="text-xl font-serif font-bold text-cream-50">
                Certified Architectural Precision
              </h3>
            </div>

            <ul className="space-y-3 text-xs text-cream-200 font-light">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Kiln Cured to 10%–12% Moisture:</strong> Thermally stabilized to prevent twisting, bowing, and checking.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>±0.5mm 4-Sided True Planing (S4S):</strong> Uniform dimensions and silky smooth finish ready for instant joinery.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Sterilized & Chemical Vacuum Preservation:</strong> Deep autoclave treatment protecting against termites for decades.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span><strong>100% Legal TFS Concessions:</strong> Official government documentation and full chain-of-custody compliance.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* 6 Key Advantages Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="badge-swahili">Faida Kuu 6</span>
          <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Our Core Competitive Strengths
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map(adv => {
            const Icon = adv.icon;
            return (
              <div key={adv.title} className="glass-card p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800">
                <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
                  <Icon size={24} />
                </div>
                <span className="text-[10px] uppercase font-bold text-wood-600 dark:text-amber-400 block font-mono">
                  {adv.swahiliTitle}
                </span>
                <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  {adv.title}
                </h3>
                <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Experience the Kiswaga Difference on Your Next Build
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-2xl mx-auto">
            Order sample timber boards, request a sawmill site inspection, or obtain an immediate computerized volume quotation.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('quote')}
              className="btn-gold text-xs px-8 py-3.5"
            >
              <span>Get a Custom Quote (Omba Bei)</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
