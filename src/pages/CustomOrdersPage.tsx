import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { timberSpeciesList } from '../data/timberData';
import { Ruler, FileText, Cog, Truck, Send, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CustomOrdersPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const CustomOrdersPage: React.FC<CustomOrdersPageProps> = ({ navigateTo }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [species, setSpecies] = useState('African Teak (Mninga)');
  const [customDimensions, setCustomDimensions] = useState('');
  const [estimatedQuantity, setEstimatedQuantity] = useState('');
  const [finishType, setFinishType] = useState('S4S 4-Sided Planed');
  const [specialNotes, setSpecialNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const steps = [
    {
      num: '01',
      title: 'Tell Us What You Need',
      swahiliTitle: 'Tueleze Mahitaji Yako',
      desc: 'Submit your custom cross-sectional dimensions, wood species preference, length requirements, or CAD architectural drawings.',
      icon: FileText
    },
    {
      num: '02',
      title: 'We Engineer & Optimize',
      swahiliTitle: 'Tunaandaa Mpango wa Ukataji',
      desc: 'Our wood technologists review fiber requirements, calculate yields, allocate dedicated kiln slots, and provide a fixed quotation.',
      icon: Ruler
    },
    {
      num: '03',
      title: 'Precision Sawing & Thermal Kiln Curing',
      swahiliTitle: 'Ukataji na Ukaushaji wa Kisasa',
      desc: 'We cut to millimeter accuracy (±0.5mm), cure in steam kilns to 10%–12% moisture, and apply vacuum pressure preservation if specified.',
      icon: Cog
    },
    {
      num: '04',
      title: 'Tagged Dispatch & On-Site Delivery',
      swahiliTitle: 'Kufungasha na Kusafirisha Hadi Site',
      desc: 'Finished bundles are end-waxed, labeled by project zone, strapped with edge guards, and delivered via our crane flatbed fleet.',
      icon: Truck
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#BA8454', '#F5B726', '#326355', '#E4C3A3']
    });
  };

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Bespoke Sizing & Non-Standard Cuts"
        swahiliBadge="Oda za Vipimo Maalum (Custom Cuts)"
        title="Custom Wood Orders: Sawn, Planed & Cured to Exact Specifications"
        subtitle="Millimeter precision tolerances, exotic species sourcing, and custom architectural profiles."
        description="Whether you need massive 8-meter structural beams, custom curved lamination timbers, or specific molding cross-sections, our master sawyers deliver exact tolerances for luxury projects."
        bgImage="https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Products', pageId: 'products' },
          { label: 'Custom Orders' }
        ]}
      />

      {/* 4-Step Custom Order Workflow (Rule 16) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Mchakato wa Hatua 4</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            How Custom Wood Orders Work
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Tell us what you need → We understand the requirement → We process → We deliver directly to your site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(step => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="glass-card p-6 space-y-4 border border-charcoal-200 dark:border-charcoal-800 relative">
                <div className="flex justify-between items-center">
                  <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 border border-wood-300/40">
                    <Icon size={22} />
                  </div>
                  <span className="text-2xl font-serif font-bold text-charcoal-300 dark:text-charcoal-700">
                    {step.num}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 font-mono block">
                    {step.swahiliTitle}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {step.title}
                  </h3>
                </div>

                <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Custom Order Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl space-y-8">
          
          <div className="space-y-2 border-b border-charcoal-200 dark:border-charcoal-800 pb-6 text-center">
            <span className="badge-swahili">Fomu ya Oda Maalum</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Submit Your Custom Wood Specification
            </h3>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              Our engineering team responds with yield calculations and pricing within 24 hours.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-forest-900 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/40">
                <CheckCircle2 size={36} />
              </div>
              <h4 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                Custom Order Submitted, Asante!
              </h4>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 max-w-md mx-auto leading-relaxed">
                We have received your custom dimensions for <strong>{species}</strong>. Our chief timber estimator will review your schedule and connect via phone or WhatsApp.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-gold text-xs px-8 py-3"
              >
                Submit Another Specification
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Arch. Hamisi"
                    className="luxury-input text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+255 7XX XXX XXX"
                    className="luxury-input text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@studio.com"
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Timber Species
                  </label>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value)}
                    className="luxury-input text-xs cursor-pointer"
                  >
                    {timberSpeciesList.map(s => (
                      <option key={s.id} value={s.name} className="bg-white dark:bg-charcoal-900">
                        {s.name}
                      </option>
                    ))}
                    <option value="Other / Multiple Species" className="bg-white dark:bg-charcoal-900">
                      Other / Multiple Species
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Surface Dressing Finish
                  </label>
                  <select
                    value={finishType}
                    onChange={(e) => setFinishType(e.target.value)}
                    className="luxury-input text-xs cursor-pointer"
                  >
                    <option value="S4S 4-Sided Planed (Smooth)" className="bg-white dark:bg-charcoal-900">S4S 4-Sided Planed (Smooth)</option>
                    <option value="Rough Sawn (Unplaned)" className="bg-white dark:bg-charcoal-900">Rough Sawn (Unplaned)</option>
                    <option value="Tongue & Groove Profile" className="bg-white dark:bg-charcoal-900">Tongue & Groove Profile</option>
                    <option value="Live Edge Slab Top" className="bg-white dark:bg-charcoal-900">Live Edge Slab Top</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Est. Quantity (Pieces or m³)
                  </label>
                  <input
                    type="text"
                    required
                    value={estimatedQuantity}
                    onChange={(e) => setEstimatedQuantity(e.target.value)}
                    placeholder="e.g. 50 pieces or 4.5 m³"
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Custom Dimension Schedule (Thickness × Width × Length) *
                </label>
                <textarea
                  rows={4}
                  required
                  value={customDimensions}
                  onChange={(e) => setCustomDimensions(e.target.value)}
                  placeholder="e.g.&#10;Line 1: 75mm x 225mm x 5.4m (Qty: 24 pcs) - Structural Beams&#10;Line 2: 25mm x 150mm x 3.6m (Qty: 60 pcs) - Mninga Joinery Planks"
                  className="luxury-input text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Project Location & Delivery Requirements
                </label>
                <input
                  type="text"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="e.g. Delivery to Arusha site needed by October 15 with crane offloader..."
                  className="luxury-input text-xs"
                />
              </div>

              <button
                type="submit"
                className="btn-gold w-full text-xs py-4 flex items-center justify-center gap-2 shadow-xl"
              >
                <Send size={15} />
                <span>Submit Custom Wood Specification (Omba Bei)</span>
              </button>

            </form>
          )}

        </div>
      </section>

    </div>
  );
};
