import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { TreePine, Axe, Cog, Sparkles, Building2, Globe, ArrowRight } from 'lucide-react';

interface OurStoryPageProps {
  navigateTo: (page: PageId) => void;
}

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ navigateTo }) => {
  const milestones = [
    {
      era: 'The Beginning',
      title: 'Roots in African Forest Stewardship',
      swahiliTitle: 'Mwanzo wa Safari na Heshima kwa Misitu',
      description: 'Founded with a singular reverence for indigenous African woods, Kiswaga Timber House began as a selective timber harvesting and community-focused forestry initiative in the Southern Highlands of Tanzania.',
      icon: TreePine,
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80'
    },
    {
      era: 'Industrial Modernization',
      title: 'Commissioning High-Precision Sawmills',
      swahiliTitle: 'Uwekezaji Kwenye Mitambo ya Kisasa ya Sawmill',
      description: 'Transitioned from basic lumber yards to high-tension automated band sawmills and multi-spindle planer molders, achieving the strict ±0.5mm dimensional squareness demanded by master architects.',
      icon: Cog,
      image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80'
    },
    {
      era: 'Scientific Thermal Curing',
      title: 'Introduction of Computerized Kiln Drying',
      swahiliTitle: 'Uanzishwaji wa Vyumba vya Kukausha Mbao (Kilns)',
      description: 'Recognizing that tropical construction was plagued by warped green timber, we invested in 120m³ computerized dehumidification kilns, guaranteeing 10%–12% moisture stabilization across all hardwood batches.',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    },
    {
      era: 'Artisanal Renaissance',
      title: 'The Master Carpentry Guild & Landmark Projects',
      swahiliTitle: 'Kuanzishwa kwa Warsha ya Useremala wa Kifahari',
      description: 'Established our fine joinery guild under Master Juma Mkwawa, crafting iconic live-edge dining suites and supplying architectural timber packages for 5-star safari lodges in Serengeti and oceanfront villas in Zanzibar.',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80'
    },
    {
      era: 'Today & The Future',
      title: 'A Modern African Powerhouse with Global Standards',
      swahiliTitle: 'Leo na Kesho: Kampuni Kinara ya Mbao Afrika',
      description: 'Today, Kiswaga Timber House stands as a symbol of African industrial quality, supplying certified structural lumber, custom timber profiles, and heirloom woodcraft to developers across East Africa.',
      icon: Globe,
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Heritage & Origins"
        swahiliBadge="Historia Yetu"
        title="Our Story: From Forestry Roots to Architectural Powerhouse"
        subtitle="A generational devotion to the noble art and science of African timber."
        description="Discover how Kiswaga Timber House grew from a selective forestry vision in the Tanzanian highlands into an internationally revered architectural timber and master woodworking house."
        bgImage="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'About Us', pageId: 'about' },
          { label: 'Our Story' }
        ]}
      />

      {/* Editorial Narrative Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
        <span className="badge-swahili">Safari ya Ustadi na Ubora</span>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
          “Wood is not merely a raw commodity. It is an enduring legacy.”
        </h2>
        <p className="text-sm sm:text-base text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
          From our earliest days, we recognized that the African continent possesses some of the most extraordinary, dense, and naturally resilient hardwood species on Earth—such as <strong className="font-semibold text-charcoal-900 dark:text-cream-50">Mninga (African Teak)</strong> and <strong className="font-semibold text-charcoal-900 dark:text-cream-50">Mkangazi (African Mahogany)</strong>. However, without scientific kiln seasoning and precision engineering, the full architectural potential of these majestic woods remained unfulfilled. We set out to change that forever.
        </p>
      </section>

      {/* Timeline Journey (Rule 25) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {milestones.map((item, idx) => {
          const Icon = item.icon;
          const isEven = idx % 2 === 0;
          return (
            <div 
              key={item.era}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center glass-card p-6 sm:p-8 border border-charcoal-200 dark:border-charcoal-800 shadow-xl`}
            >
              {/* Visual Image */}
              <div className="w-full lg:w-1/2 relative h-64 sm:h-72 overflow-hidden border border-charcoal-300 dark:border-charcoal-700">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
                  {item.era}
                </div>
              </div>

              {/* Story Details */}
              <div className="w-full lg:w-1/2 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400">
                    <Icon size={18} />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
                    {item.swahiliTitle}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-2xl font-serif font-bold text-cream-50">
              Ready to write your project’s timber chapter?
            </h3>
            <p className="text-xs text-cream-300 font-light">
              Speak with our senior wood technologists for species recommendations and custom sawmill schedules.
            </p>
          </div>
          <button
            onClick={() => navigateTo('quote')}
            className="btn-gold text-xs px-8 py-4 shrink-0"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
