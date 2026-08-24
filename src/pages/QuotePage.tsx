import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { timberSpeciesList } from '../data/timberData';
import { Send, CheckCircle2, MessageCircle, FileText, ArrowRight, Sparkles, Box, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuotePageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
  initialParams?: Record<string, string>;
}

export const QuotePage: React.FC<QuotePageProps> = ({ navigateTo, initialParams = {} }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productType, setProductType] = useState('Structural Hardwood Planks');
  const [timberType, setTimberType] = useState(initialParams.species || 'African Teak (Mninga)');
  const [quantity, setQuantity] = useState(initialParams.quantity || '20 Pieces');
  const [requiredSize, setRequiredSize] = useState(initialParams.dimensions || '50mm x 150mm x 4.0m (2" x 6")');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState(
    initialParams.volume ? `Calculated Volume: ${initialParams.volume} m³` : ''
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialParams.species) setTimberType(initialParams.species);
    if (initialParams.dimensions) setRequiredSize(initialParams.dimensions);
    if (initialParams.quantity) setQuantity(`${initialParams.quantity} Pieces`);
    if (initialParams.volume) setAdditionalRequirements(`Calculated Volume: ${initialParams.volume} m³`);
  }, [initialParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#BA8454', '#F5B726', '#326355', '#E4C3A3']
    });
  };

  const handleWhatsAppDispatch = () => {
    const text = encodeURIComponent(
      `Jambo Kiswaga Timber House! I am requesting a formal quotation:\n*Name:* ${fullName}\n*Phone:* ${phone}\n*Timber Species:* ${timberType}\n*Product:* ${productType}\n*Required Size:* ${requiredSize}\n*Quantity:* ${quantity}\n*Delivery Location:* ${deliveryLocation || 'Dar es Salaam'}\n*Additional Notes:* ${additionalRequirements || 'None'}`
    );
    window.open(`https://wa.me/255748090376?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Direct Sawmill Quotation Desk"
        swahiliBadge="Omba Bei Rasmi ya Mbao"
        title="Request a Custom Timber & Sawmill Quotation"
        subtitle="Transparent volume pricing, TFS certification, and guaranteed lead times."
        description="Fill in your project requirements below to receive a formal quotation with certified moisture levels, precision tolerances, and flatbed transport options."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Get a Quote' }]}
      />

      {/* Main Quote Experience (Rule 17) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl space-y-8">
          
          <div className="space-y-2 text-center border-b border-charcoal-200 dark:border-charcoal-800 pb-6">
            <span className="badge-swahili">Fomu Rasmi ya Makadirio</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Timber Specification & Quote Request
            </h2>
            <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
              All quotes include certified kiln moisture documentation and official TFS transport clearance.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-6 animate-reveal">
              <div className="w-16 h-16 bg-forest-900 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/40">
                <CheckCircle2 size={36} />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  Quote Request Received, Asante Sana!
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 dark:text-cream-300 max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. Our senior estimating engineers have received your schedule for <strong>{timberType}</strong> ({quantity}). We will deliver your formal quotation within 12 business hours.
                </p>
              </div>

              {/* Direct WhatsApp Instant Action */}
              <div className="p-6 bg-emerald-950/40 border border-emerald-600/40 text-cream-100 max-w-md mx-auto space-y-3">
                <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <MessageCircle size={16} />
                  <span>Need Instant WhatsApp Confirmation?</span>
                </div>
                <p className="text-[11px] text-cream-300 font-light">
                  Click below to dispatch your pre-filled quotation summary directly to our WhatsApp logistics team.
                </p>
                <button
                  onClick={handleWhatsAppDispatch}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>Send Quote Summary via WhatsApp</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn-outline text-xs px-8 py-3"
                >
                  Submit Another Quote Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Client Details */}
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
                    placeholder="e.g. Eng. Patrick Mwita"
                    className="luxury-input text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Phone Number (WhatsApp) *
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
                    placeholder="name@company.com"
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              {/* Row 2: Timber & Product Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Timber Species (Aina ya Mbao) *
                  </label>
                  <select
                    value={timberType}
                    onChange={(e) => setTimberType(e.target.value)}
                    className="luxury-input text-xs cursor-pointer"
                  >
                    {timberSpeciesList.map(s => (
                      <option key={s.id} value={s.name} className="bg-white dark:bg-charcoal-900">
                        {s.name} ({s.category})
                      </option>
                    ))}
                    <option value="Multiple Timber Species" className="bg-white dark:bg-charcoal-900">
                      Multiple Timber Species (Attached in schedule)
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Product Classification *
                  </label>
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="luxury-input text-xs cursor-pointer"
                  >
                    <option value="Structural Hardwood Beams" className="bg-white dark:bg-charcoal-900">Structural Hardwood Beams</option>
                    <option value="Kiln-Dried Roofing Pine (2x4 / 2x6)" className="bg-white dark:bg-charcoal-900">Kiln-Dried Roofing Pine (2x4 / 2x6)</option>
                    <option value="Solid Hardwood Flooring (T&G)" className="bg-white dark:bg-charcoal-900">Solid Hardwood Flooring (T&G)</option>
                    <option value="Architectural Decking Planks" className="bg-white dark:bg-charcoal-900">Architectural Decking Planks</option>
                    <option value="Single-Slab Live-Edge Dining Top" className="bg-white dark:bg-charcoal-900">Single-Slab Live-Edge Dining Top</option>
                    <option value="Custom Sawn-to-Spec Batch" className="bg-white dark:bg-charcoal-900">Custom Sawn-to-Spec Batch</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Dimensions & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Required Dimensions (Thickness × Width × Length) *
                  </label>
                  <input
                    type="text"
                    required
                    value={requiredSize}
                    onChange={(e) => setRequiredSize(e.target.value)}
                    placeholder="e.g. 50mm x 150mm x 4.0m or 2x6 x 14ft"
                    className="luxury-input text-xs font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Required Quantity (Pieces or Total Volume) *
                  </label>
                  <input
                    type="text"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 40 pieces or 3.8 m³"
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              {/* Row 4: Location & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Delivery Location (City / Region) *
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    placeholder="e.g. Masaki, Dar es Salaam or Arusha Site"
                    className="luxury-input text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                    Preferred Delivery Date / Milestone
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="luxury-input text-xs"
                  />
                </div>
              </div>

              {/* Row 5: Additional Requirements */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                  Additional Project Requirements & Specifications
                </label>
                <textarea
                  rows={3}
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  placeholder="Specify chemical treatment (CCA/Boron), surface finish (S4S planed or rough sawn), or packaging requests..."
                  className="luxury-input text-xs"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-gold w-full text-xs py-4 flex items-center justify-center gap-2 shadow-2xl"
                >
                  <Send size={15} />
                  <span>Submit Official Quote Request (Omba Bei Sasa)</span>
                </button>
              </div>

            </form>
          )}

        </div>
      </section>

    </div>
  );
};
