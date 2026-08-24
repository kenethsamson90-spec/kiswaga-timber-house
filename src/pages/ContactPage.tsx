import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { DepotMap } from '../components/interactive/DepotMap';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, Navigation } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactPageProps {
  navigateTo: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ navigateTo }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Timber Purchase & Sizing');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#BA8454', '#F5B726', '#326355']
    });
  };

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Direct Sawmill & Workshop Desks"
        swahiliBadge="Wasiliana Nasi"
        title="Contact Kiswaga Timber House: Depots in Dar es Salaam & Iringa"
        subtitle="Speak directly with our timber engineering specialists and sawmill managers."
        description="Whether you are requesting a certified timber quotation, scheduling a sawmill log inspection, or tracking our delivery flatbeds, our team and depots are at your service."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Main Contact Grid: Info Cards vs Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Depot Locations Card */}
            <div className="glass-card p-6 sm:p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 border border-forest-600/30">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-wood-600 dark:text-amber-400 block font-mono">
                    Depot & Workshop Locations
                  </span>
                  <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    Primary Operations
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-xs text-charcoal-700 dark:text-cream-200 font-light border-t border-charcoal-200 dark:border-charcoal-800 pt-3">
                <div>
                  <strong className="text-charcoal-950 dark:text-cream-50 block font-semibold">Dar es Salaam Distribution & Finishing Yard:</strong>
                  <span>Plot 42, Nyerere Road / Industrial Area, Dar es Salaam, Tanzania</span>
                </div>
                <div>
                  <strong className="text-charcoal-950 dark:text-cream-50 block font-semibold">Iringa Highland Sawmill Facility:</strong>
                  <span>Industrial Zone, Tanangozi / Iringa Corridor, Iringa, Tanzania</span>
                </div>
              </div>
            </div>

            {/* Direct Communication Channels */}
            <div className="glass-card p-6 sm:p-8 space-y-4 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
              <div className="space-y-4 text-xs">
                
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block text-[10px]">
                      Instant WhatsApp & Call Desk:
                    </span>
                    <a
                      href="https://wa.me/255748090376"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline block"
                    >
                      +255 748 090 376
                    </a>
                    <p className="text-[11px] text-charcoal-500 font-light mt-0.5">
                      Fastest response for quick stock checks & live timber photos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block text-[10px]">
                      Direct Telephone Line:
                    </span>
                    <a
                      href="tel:+255748090376"
                      className="font-mono text-xs font-bold text-charcoal-900 dark:text-cream-100 hover:underline block"
                    >
                      +255 748 090 376
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block text-[10px]">
                      Email Dispatch:
                    </span>
                    <span className="font-mono text-xs font-bold text-charcoal-900 dark:text-cream-100">
                      info@kiswagatimberhouse.com • sales@kiswagatimberhouse.com
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-cream-200 dark:bg-charcoal-800 text-charcoal-900 dark:text-cream-100 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block text-[10px]">
                      Depot Operating Hours:
                    </span>
                    <span>Monday – Friday: 7:30 AM – 5:30 PM (EAT)</span>
                    <span className="block">Saturday: 8:00 AM – 2:00 PM | Sunday: Closed</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-2xl space-y-6">
              
              <div className="space-y-1 border-b border-charcoal-200 dark:border-charcoal-800 pb-4">
                <span className="badge-swahili">Fomu ya Mawasiliano</span>
                <h3 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  Send a Message to the Sawmill Desk
                </h3>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-forest-900 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/40">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    Message Sent, Asante!
                  </h4>
                  <p className="text-xs text-charcoal-600 dark:text-cream-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Kiswaga Timber House. A member of our timber engineering desk will respond promptly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-gold text-xs px-8 py-3"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Arch. Mwita"
                        className="luxury-input text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+255 748 090 376"
                        className="luxury-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="luxury-input text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                        Inquiry Nature
                      </label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="luxury-input text-xs cursor-pointer"
                      >
                        <option value="Timber Purchase & Sizing">Timber Purchase & Sizing</option>
                        <option value="Kiln Drying & Contract Processing">Kiln Drying & Contract Processing</option>
                        <option value="Custom Live-Edge Furniture">Custom Live-Edge Furniture</option>
                        <option value="Wholesale Contractor Tender">Wholesale Contractor Tender</option>
                        <option value="Sawmill Visit Appointment">Sawmill Visit Appointment</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 dark:text-cream-300">
                      Message / Project Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please describe your timber requirements, project location, and required dimensions..."
                      className="luxury-input text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full text-xs py-4 flex items-center justify-center gap-2 shadow-xl"
                  >
                    <Send size={15} />
                    <span>Send Message to Timber Desk</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Interactive Live Google Maps Depot Locator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <DepotMap />
      </section>

    </div>
  );
};
