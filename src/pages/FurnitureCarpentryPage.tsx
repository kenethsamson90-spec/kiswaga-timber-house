import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { Sparkles, Award, CheckCircle2, ArrowRight, Heart, Send } from 'lucide-react';
import { servicesList } from '../data/servicesData';

interface FurnitureCarpentryPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const FurnitureCarpentryPage: React.FC<FurnitureCarpentryPageProps> = ({ navigateTo }) => {
  const service = servicesList.find(s => s.id === 'furniture-carpentry') || servicesList[2];

  const bespokeOfferings = [
    {
      title: 'Single-Slab Live-Edge Dining Tables',
      swahiliTitle: 'Meza Kubwa za Mninga za Mbao Nzima',
      desc: 'Handcrafted from single mature African Teak logs with preserved natural live edges, butterfly key stabilizers, and silky satin oil finishes.',
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Executive Boardroom & Diplomatic Suites',
      swahiliTitle: 'Meza Kubwa za Mikutano ya Kidiplomasia',
      desc: 'Spanning up to 8.0 meters in continuous solid hardwood with integrated concealed cable routing, biometric ports, and African Blackwood inlays.',
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Architectural Solid Hardwood Entrance Doors',
      swahiliTitle: 'Milango Mikubwa ya Mninga na Mkangazi',
      desc: 'Heavy pivot doors engineered with interior steel stabilization bars and weatherproof seals to prevent tropical humidity deflection.',
      image: 'https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Luxury Safari Lodge Bespoke Fitting Packages',
      swahiliTitle: 'Samani za Kitalii za Hoteli za Kifahari',
      desc: 'Complete solid wood bedroom suites, bathroom vanity consoles, and outdoor pool lounges designed to blend into the African savannah.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Bespoke Studio & Fine Joinery"
        swahiliBadge="Useremala wa Kifahari na Samani za Mbao"
        title="Heirloom Hardwood Furniture & Architectural Joinery"
        subtitle="Where ancient woodworking traditions unite with contemporary African architecture."
        description="Under the direction of Master Craftsman Juma Mkwawa, our carpentry studio shapes solid African Teak, African Mahogany, and African Blackwood into bespoke dining tables, executive suites, and luxury architectural woodwork."
        bgImage="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Services', pageId: 'services' },
          { label: 'Furniture & Carpentry' }
        ]}
      />

      {/* Bespoke Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Sanaa ya Useremala</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Artisanal Bespoke Furniture Commissions
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every commissioned piece is individually cataloged, grain-matched, and guaranteed for generations of daily use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bespokeOfferings.map(item => (
            <div key={item.title} className="glass-card overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-xl group flex flex-col justify-between">
              <div className="relative h-72 overflow-hidden bg-charcoal-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
                    {item.swahiliTitle}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-cream-50 mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {item.desc}
                </p>

                <div className="pt-3 border-t border-charcoal-200 dark:border-charcoal-800">
                  <button
                    onClick={() => navigateTo('quote', { species: 'African Teak (Mninga)', dimensions: item.title })}
                    className="btn-gold w-full text-xs py-2.5 flex items-center justify-center gap-1.5"
                  >
                    <span>Inquire About Bespoke Commission</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Joinery Philosophy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="badge-swahili">Heshima kwa Mbao Halisi</span>
            <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Zero Nails. Traditional Mortise, Tenon & Butterfly Joinery.
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              Solid wood expands and contracts with changes in ambient humidity. Mechanical screws and metal brackets fight this natural movement, leading to cracked wood.
            </p>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              We employ interlocking Japanese and traditional African wooden joinery—sliding dovetails, drawbored mortise and tenons, and hand-carved African Blackwood (Mpingo) butterfly keys. This allows the timber to breathe freely while remaining structurally indestructible for decades.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>Hand-rubbed Danish and botanical teak oils enhancing organic wood sheen.</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-charcoal-800 dark:text-cream-200">
                <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
                <span>Zero toxic VOC lacquers; child-safe and food-safe wax options.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80"
              alt="Artisan hand planing wooden table"
              className="w-full h-80 sm:h-96 object-cover border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Commission a Signature Woodcraft Centerpiece
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Schedule a private consultation with Master Juma Mkwawa at our Dar es Salaam workshop to hand-select your raw timber slab.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-8 py-3.5">
              <span>Book Joinery Consultation</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
