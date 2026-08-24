import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { projectsList } from '../data/projectsData';
import { ArrowRight, MapPin, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface ProjectsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Safari Lodge',
    'Pergola & Decking',
    'Fine Carpentry',
    'Luxury Villa'
  ];

  const filteredProjects = projectsList.filter(p => 
    selectedCategory === 'All' || p.category === selectedCategory
  );

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Architectural Portfolio"
        swahiliBadge="Miradi Yetu ya Kifahari"
        title="Landmark Architectural Projects Built with Kiswaga Timber"
        subtitle="From 5-star Serengeti luxury safari lodges to oceanfront Zanzibar villas."
        description="Explore our celebrated architectural portfolio across East Africa. Discover how architects and master builders harness our kiln-dried African hardwoods to create breathtaking, durable wooden landmarks."
        bgImage="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[{ label: 'Projects' }]}
      />

      {/* Category Tabs & Projects Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-4">
          <div className="space-y-1">
            <span className="badge-swahili">Aina ya Miradi</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              Selected Case Studies
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-forest-950 text-cream-50 dark:bg-amber-500 dark:text-charcoal-950 shadow-md'
                    : 'bg-cream-100 dark:bg-charcoal-800 text-charcoal-700 dark:text-cream-300 hover:bg-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="glass-card flex flex-col justify-between overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-2xl group"
            >
              <div className="relative h-80 overflow-hidden bg-charcoal-950">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/30 to-transparent" />
                
                <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
                  {project.category}
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-2 text-xs text-cream-300 font-mono">
                    <MapPin size={13} className="text-wood-400" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <Calendar size={13} className="text-wood-400" />
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream-50 mt-1">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 block">
                      Architectural Challenge:
                    </span>
                    <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light line-clamp-3">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400 block">
                      Timber Sourced:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.materialsUsed.map(m => (
                        <span key={m} className="text-[10px] bg-cream-200 dark:bg-charcoal-800 text-charcoal-800 dark:text-cream-200 px-2.5 py-0.5 border border-charcoal-300 dark:border-charcoal-700">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.testimonial && (
                    <div className="p-3.5 bg-cream-100/70 dark:bg-charcoal-950 border-l-2 border-amber-500 text-xs italic text-charcoal-700 dark:text-cream-300 font-serif">
                      “{project.testimonial.quote.slice(0, 110)}...”
                      <span className="block text-[10px] font-sans font-bold text-charcoal-900 dark:text-cream-100 not-italic mt-1">
                        — {project.testimonial.author}, {project.testimonial.role}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-charcoal-200 dark:border-charcoal-800">
                  <button
                    onClick={() => navigateTo('project-details')}
                    className="btn-gold w-full text-xs py-3 flex items-center justify-center gap-2"
                  >
                    <span>Read Deep Case Study (Storytelling)</span>
                    <ArrowRight size={14} />
                  </button>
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
            Have an Architectural Project in the Planning Phase?
          </h3>
          <p className="text-xs sm:text-sm text-cream-300 font-light max-w-xl mx-auto">
            Our principal timber engineers consult directly with architectural studios on wood species selection, joint detailing, and moisture equilibrium.
          </p>
          <div className="pt-2">
            <button onClick={() => navigateTo('contact')} className="btn-gold text-xs px-8 py-3.5">
              <span>Connect with Architectural Timber Desk</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
