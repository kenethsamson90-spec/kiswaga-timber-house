import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { testimonialsList } from '../data/testimonialsData';
import { Star, ShieldCheck, MapPin, Building2, ArrowRight } from 'lucide-react';

interface TestimonialsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ navigateTo }) => {
  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Verified Client Testimonials"
        swahiliBadge="Ushuhuda wa Wateja Wetu"
        title="Trusted by Leading Architects, Engineers & Master Builders"
        subtitle="Real experiences from landmark projects across Tanzania, Zanzibar & East Africa."
        description="Read what principal architects, commercial contractors, and luxury resort developers say about Kiswaga Timber House's kiln drying accuracy, hardwood quality, and punctual logistics."
        bgImage="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Resources', pageId: 'blog' },
          { label: 'Testimonials' }
        ]}
      />

      {/* Testimonials Grid (Rule 29) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Uhakiki wa Miradi</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Enduring Partnerships Across Landmark Builds
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every testimonial represents a real project successfully delivered with certified Kiswaga timber.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsList.map(t => (
            <div
              key={t.id}
              className="glass-card p-8 sm:p-10 border border-charcoal-200 dark:border-charcoal-800 shadow-xl space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#F5B726" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-forest-700 dark:text-forest-400 font-bold uppercase bg-forest-100 dark:bg-forest-950 px-2.5 py-0.5">
                    Verified Build
                  </span>
                </div>

                <div className="text-3xl text-wood-500 font-serif leading-none">“</div>

                <p className="text-sm sm:text-base font-serif italic text-charcoal-800 dark:text-cream-100 leading-relaxed">
                  {t.quote}
                </p>
              </div>

              <div className="pt-6 border-t border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {t.clientName}
                  </h4>
                  <span className="text-xs text-wood-700 dark:text-amber-400 block font-medium">
                    {t.role} • {t.company}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] text-charcoal-500 dark:text-charcoal-400 font-mono mt-0.5">
                    <MapPin size={11} />
                    <span>{t.location} • Project: {t.project}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Join Our Network of Satisfied Master Builders
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Experience why leading hospitality developers and structural engineers choose Kiswaga for their most demanding timber projects.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-8 py-3.5">
              <span>Start Your Custom Order</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
