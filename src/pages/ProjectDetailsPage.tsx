import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { projectsList } from '../data/projectsData';
import { MapPin, Calendar, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, Send } from 'lucide-react';

interface ProjectDetailsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({ navigateTo }) => {
  const project = projectsList[0]; // Serengeti Eco-Lodge & Villa Kibo Case Study

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge={`Architectural Case Study • ${project.category}`}
        swahiliBadge="Mchanganuo wa Mradi Halisi"
        title={project.title}
        subtitle={`${project.location} • Completed in ${project.year}`}
        description="A master study in sustainable African timber architecture, zero-impact national park construction, and multi-generational hardwood joinery."
        bgImage={project.heroImage}
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Projects', pageId: 'projects' },
          { label: 'Case Study: Serengeti Eco-Lodge' }
        ]}
      />

      {/* Main 5-Stage Storytelling Journey (Rule 18) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Stage 1: The Architectural Challenge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="badge-swahili">01. Changamoto ya Usanifu</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              The Challenge: Extreme Tropical Exposure with Zero-Impact National Park Logistics
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80"
              alt="Serengeti luxury lodge elevated timber structures"
              className="w-full h-80 object-cover border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
            />
          </div>
        </div>

        {/* Stage 2: Timber Selection & Material Engineering */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
              alt="Mninga timber grain inspection"
              className="w-full h-80 object-cover border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
            <span className="badge-swahili">02. Uchaguzi wa Mbao</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Timber Selection: African Teak (Mninga) & Treated Structural Eucalyptus
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              {project.timberSelection}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.materialsUsed.map(m => (
                <span key={m} className="px-3 py-1 bg-wood-100 dark:bg-wood-950 text-wood-800 dark:text-wood-300 text-xs font-bold font-mono">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stage 3: The Sawmill & Prefabrication Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-card p-8 sm:p-12 border border-charcoal-200 dark:border-charcoal-800 shadow-xl">
          <div className="lg:col-span-6 space-y-4">
            <span className="badge-swahili">03. Mchakato wa Sawmill</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Sawmill Process: 100% Pre-Cut, Numbered & Test-Assembled
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 dark:text-cream-200 font-light leading-relaxed">
              {project.process}
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1000&q=80"
              alt="Sawmill prefabrication"
              className="w-full h-80 object-cover border border-charcoal-300 dark:border-charcoal-700 shadow-2xl"
            />
          </div>
        </div>

        {/* Stage 4 & 5: Craftsmanship & Final Result */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="p-8 sm:p-10 bg-forest-950 text-cream-50 border border-forest-800 space-y-4 shadow-2xl">
            <span className="badge-swahili">04. Ustadi wa Useremala</span>
            <h3 className="text-2xl font-serif font-bold text-cream-50">
              Master Craftsmanship Details
            </h3>
            <p className="text-xs sm:text-sm text-cream-200 font-light leading-relaxed">
              {project.craftsmanship}
            </p>
          </div>

          <div className="p-8 sm:p-10 bg-charcoal-950 text-cream-50 border border-wood-500/40 space-y-4 shadow-2xl">
            <span className="badge-swahili">05. Matokeo ya Mwisho</span>
            <h3 className="text-2xl font-serif font-bold text-cream-50">
              The Architectural Result
            </h3>
            <p className="text-xs sm:text-sm text-cream-200 font-light leading-relaxed">
              {project.result}
            </p>
          </div>

        </div>

        {/* Verified Architect Testimonial */}
        {project.testimonial && (
          <div className="p-8 sm:p-12 bg-charcoal-900 border-l-4 border-amber-500 space-y-4 shadow-2xl">
            <span className="text-amber-400 text-3xl font-serif">“</span>
            <p className="text-base sm:text-lg font-serif italic text-cream-100 leading-relaxed">
              {project.testimonial.quote}
            </p>
            <div className="pt-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-cream-50">
                {project.testimonial.author}
              </h4>
              <span className="text-xs text-amber-400 font-light">
                {project.testimonial.role}
              </span>
            </div>
          </div>
        )}

      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-charcoal-950 text-cream-50 border border-wood-500/40 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
            Inspired to Build Your Next Architectural Landmark?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Our principal timber engineers will assist you in drafting exact timber schedules and volume quotes.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('quote')} className="btn-gold text-xs px-8 py-3.5">
              <span>Request Project Timber Quotation</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
