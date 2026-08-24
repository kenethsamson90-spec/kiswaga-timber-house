import React, { useState } from 'react';
import { TreePine, Axe, Cog, Scissors, Sparkles, Home, ArrowRight, CheckCircle } from 'lucide-react';
import { PageId } from '../../types';

interface TimberJourneyProps {
  navigateTo?: (page: PageId) => void;
}

export const TimberJourney: React.FC<TimberJourneyProps> = ({ navigateTo }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const journeySteps = [
    {
      number: '01',
      title: 'Indigenous Forest & Sustainable Concessions',
      swahiliTitle: 'Misitu Asili na Uvunaji Endelevu',
      icon: TreePine,
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      description: 'Our journey begins in licensed sustainable concession forests across Tanzania and East Africa. Trees are carefully identified, GPS-tagged, and logged only upon reaching certified mature harvesting girth under strict TFS quotas.',
      specs: ['100% Chain-of-Custody Tracking', 'Selective Quota Thinning', '10 Saplings Replanted per Harvested Tree'],
    },
    {
      number: '02',
      title: 'Selective Harvest & Log Transport',
      swahiliTitle: 'Uvunaji Maalum na Usafirishaji wa Magogo',
      icon: Axe,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
      description: 'Specialized low-impact skidders extract mature hardwood trunks with minimal disruption to the forest understory. Logs are barcoded, measured, and transported via heavy flatbeds to our primary sawmill facility.',
      specs: ['Ultrasonic Log Core Density Scanning', 'Official Government Transport Permits', 'Zero-Impact Forest Extraction Routes'],
    },
    {
      number: '03',
      title: 'Industrial Band Sawing & Primary Breakdown',
      swahiliTitle: 'Ukataji wa Awali Kwenye Sawmill',
      icon: Cog,
      image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80',
      description: 'Laser-aligned industrial band saws perform precision quarter-sawn and rift-sawn cuts to preserve the radial grain beauty and optimize dimensional stability. Thin-kerf technology prevents wood fiber waste.',
      specs: ['High-Tension German Steel Band Blades', 'Quarter-Sawn & Flitch Cuts', 'Computerized Yield Maximization'],
    },
    {
      number: '04',
      title: 'Computerized Thermal Kiln Curing',
      swahiliTitle: 'Ukaushaji wa Kisasa (Kiln Drying)',
      icon: Scissors,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      description: 'Green lumber is stacked with precision spacing stickers and cured in 120m³ computer-controlled steam kilns. Scientific humidity-temperature ramps gradually bring core moisture down to a stabilized 10%–12%.',
      specs: ['Thermal Dehumidification Kilns', 'Electronic Moisture Pin Verification', 'Borer & Insect Sterilization'],
    },
    {
      number: '05',
      title: 'Master Carpentry, Planing & S4S Dressing',
      swahiliTitle: 'Useremala wa Kisasa na Upigaji Randa',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1200&q=80',
      description: 'Stabilized timber enters our high-precision milling shop for 4-side planing (S4S), tongue-and-groove profiling, and master joinery craftsmanship for luxury live-edge tables, architectural doors, and structural trusses.',
      specs: ['Weinig 6-Spindle Planer Molders', 'Traditional Mortise & Tenon Joinery', 'Hand-Sanded Silk Satin Sheen'],
    },
    {
      number: '06',
      title: 'Finished Architectural Masterpieces',
      swahiliTitle: 'Miradi Mikubwa ya Kifahari ya Mbao',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80',
      description: 'From 5-star Serengeti luxury lodges and oceanfront Zanzibar villas to diplomatic boardroom tables in Dar es Salaam, Kiswaga timber breathes warmth, soul, and generational endurance into built spaces.',
      specs: ['Resort & Villa Installations', 'Lifetime Structural Performance', 'Generational African Woodcraft Heritage'],
    }
  ];

  const current = journeySteps[activeStep];

  return (
    <div className="space-y-10">
      
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="badge-swahili">Mchakato wa Mbao</span>
            <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
              Signature Experience
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-charcoal-900 dark:text-cream-50 font-semibold">
            The Journey of Timber: Forest to Finished Form
          </h3>
        </div>
        <p className="text-xs text-charcoal-500 dark:text-cream-300 font-light max-w-md">
          Explore the 6 meticulous stages every Kiswaga tree undergoes to become certified architectural-grade lumber.
        </p>
      </div>

      {/* Interactive Step Navigator Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
        {journeySteps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === activeStep;
          return (
            <button
              key={step.number}
              onClick={() => setActiveStep(idx)}
              className={`p-3.5 sm:p-4 text-left transition-all duration-300 border flex flex-col justify-between gap-3 relative ${
                isActive
                  ? 'bg-forest-950 text-cream-50 dark:bg-charcoal-900 border-amber-400 shadow-xl scale-[1.02]'
                  : 'bg-cream-100/70 dark:bg-charcoal-900/60 text-charcoal-700 dark:text-cream-200 border-charcoal-200 dark:border-charcoal-800 hover:bg-cream-200 dark:hover:bg-charcoal-800'
              }`}
            >
              <div className="flex justify-between items-center w-full">
                <span className={`font-mono text-xs font-bold ${isActive ? 'text-amber-400' : 'text-wood-600 dark:text-charcoal-400'}`}>
                  {step.number}
                </span>
                <Icon size={16} className={isActive ? 'text-amber-400' : 'text-charcoal-400'} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider line-clamp-2">
                {step.title.split('&')[0]}
              </span>
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-amber-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-card p-6 sm:p-8 lg:p-10 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl">
        
        {/* Left Visual (6 cols) */}
        <div className="lg:col-span-6 relative h-[320px] sm:h-[420px] overflow-hidden border border-charcoal-200 dark:border-charcoal-700 group">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
          
          <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3.5 py-1.5 border border-wood-500/40 text-amber-400 text-xs font-mono font-bold">
            STAGE {current.number} OF 06
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[11px] font-sans tracking-widest uppercase font-semibold text-amber-300 block">
              {current.swahiliTitle}
            </span>
          </div>
        </div>

        {/* Right Editorial Story (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-wood-600 dark:text-amber-400 block">
              Step {current.number} Technical Protocol
            </span>
            <h4 className="text-2xl sm:text-3xl font-serif text-charcoal-900 dark:text-cream-50 font-bold">
              {current.title}
            </h4>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 leading-relaxed font-light">
              {current.description}
            </p>
          </div>

          {/* Technical Specs Checklist */}
          <div className="space-y-2.5 pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-800 dark:text-cream-200">
              Quality Assurance Milestones:
            </span>
            <div className="space-y-2">
              {current.specs.map(spec => (
                <div key={spec} className="flex items-center gap-2.5 text-xs text-charcoal-700 dark:text-cream-300">
                  <CheckCircle size={15} className="text-amber-500 shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-charcoal-200 dark:border-charcoal-800">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="px-4 py-2 text-xs uppercase font-semibold border border-charcoal-300 dark:border-charcoal-700 disabled:opacity-40 hover:bg-cream-200 dark:hover:bg-charcoal-800"
              >
                Previous Stage
              </button>
              <button
                onClick={() => setActiveStep(Math.min(journeySteps.length - 1, activeStep + 1))}
                disabled={activeStep === journeySteps.length - 1}
                className="px-4 py-2 text-xs uppercase font-semibold bg-forest-900 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 disabled:opacity-40 hover:bg-forest-800"
              >
                Next Stage
              </button>
            </div>

            {navigateTo && (
              <button
                onClick={() => navigateTo('timber-processing')}
                className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>View Sawmill Specs</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
