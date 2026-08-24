import React, { useState } from 'react';
import { PageId, JobOpening } from '../types';
import { PageHero } from '../components/common/PageHero';
import { jobOpeningsList } from '../data/careersData';
import { JobApplyModal } from '../components/interactive/JobApplyModal';
import { Briefcase, Heart, Award, Sparkles, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CareersPageProps {
  navigateTo: (page: PageId) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ navigateTo }) => {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);

  const perks = [
    { title: 'Master Craft Guild Mentorship', desc: 'Work directly alongside 3rd-generation sawyers and joiners.' },
    { title: 'Modern Industrial Safety Standards', desc: 'Top-tier PPE, OSHA health compliance, and modern European machinery.' },
    { title: 'Community & Reforestation Pride', desc: 'Participate actively in our native tree-planting and forest nursery programs.' },
    { title: 'Competitive Wages & Health Coverage', desc: 'Comprehensive health insurance, milestone bonuses, and paid training.' }
  ];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Careers & Apprenticeships"
        swahiliBadge="Fursa za Kazi na Mafunzo"
        title="Build Your Craft with Africa's Premier Timber House"
        subtitle="Join our community of wood scientists, master sawyers, and architectural joiners."
        description="We are passionate about preserving traditional woodworking heritage while advancing technological sawmill excellence in Tanzania. Explore our active openings and apprentice programs below."
        bgImage="https://images.unsplash.com/photo-1502005229762-ee1c8d0e513a?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'About Us', pageId: 'about' },
          { label: 'Careers' }
        ]}
      />

      {/* Culture & Perks Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Utamaduni Wetu</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Why Build Your Career at Kiswaga Timber House?
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            We foster an environment of craftsmanship pride, mutual respect, continuous learning, and environmental honor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map(p => (
            <div key={p.title} className="glass-card p-6 space-y-3 border border-charcoal-200 dark:border-charcoal-800">
              <div className="p-3 bg-wood-100 dark:bg-wood-950 text-wood-700 dark:text-amber-400 w-fit border border-wood-300/40">
                <Sparkles size={20} />
              </div>
              <h3 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                {p.title}
              </h3>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Job Openings Grid (Rule 32) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-1">
          <span className="badge-swahili">Nafasi za Kazi Zilizopo</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Current Openings & Apprenticeships
          </h2>
        </div>

        <div className="space-y-6">
          {jobOpeningsList.map(job => (
            <div
              key={job.id}
              className="glass-card p-6 sm:p-8 border border-charcoal-200 dark:border-charcoal-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-amber-400/50 transition-all"
            >
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 bg-forest-900 text-cream-50 font-bold uppercase font-mono">
                    {job.type}
                  </span>
                  <span className="text-charcoal-400">•</span>
                  <span className="text-wood-600 dark:text-amber-400 font-medium">
                    {job.department}
                  </span>
                  <span className="text-charcoal-400">•</span>
                  <span className="flex items-center gap-1 text-charcoal-500 dark:text-cream-300">
                    <MapPin size={12} />
                    {job.location}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                  {job.title}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                  {job.description}
                </p>

                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block">
                    Core Requirements:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-charcoal-700 dark:text-cream-300">
                    {job.requirements.slice(0, 2).map(r => (
                      <div key={r} className="flex items-center gap-1.5">
                        <CheckCircle2 size={13} className="text-amber-500 shrink-0" />
                        <span className="truncate">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="shrink-0 pt-4 md:pt-0">
                <button
                  onClick={() => setSelectedJob(job)}
                  className="btn-gold text-xs px-6 py-3.5 w-full md:w-auto flex items-center justify-center gap-2"
                >
                  <span>Apply Now</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Modal */}
      {selectedJob && (
        <JobApplyModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}

    </div>
  );
};
