import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { teamList } from '../data/teamData';
import { Award, Briefcase, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface TeamPageProps {
  navigateTo: (page: PageId) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ navigateTo }) => {
  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="Master Sawyers & Leadership"
        swahiliBadge="Uongozi na Mafundi Wetu"
        title="The Artisans, Wood Technologists & Master Sawyers"
        subtitle="Generations of African woodworking tradition united with engineering precision."
        description="Meet the leadership and master guild artisans steering Kiswaga Timber House. From forestry concession managers and kiln scientists to senior joiners, our team guarantees unmatched timber excellence."
        bgImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'About Us', pageId: 'about' },
          { label: 'Our Team' }
        ]}
      />

      {/* Team Profiles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="badge-swahili">Wataalamu wa Mbao</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
            Decades of Deep African Wood Mastery
          </h2>
          <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light">
            Every log that enters our sawmill is evaluated by certified wood scientists and shaped by master craftsmen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {teamList.map((member, idx) => (
            <div
              key={member.id}
              className="glass-card flex flex-col sm:flex-row overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-xl group"
            >
              {/* Photo */}
              <div className="sm:w-2/5 relative h-72 sm:h-auto overflow-hidden bg-charcoal-950">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/40">
                  {member.experienceYears}+ Yrs Exp
                </div>
              </div>

              {/* Bio & Details */}
              <div className="sm:w-3/5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-amber-500 font-mono block">
                    {member.swahiliRole}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold text-wood-700 dark:text-wood-400 block">
                    {member.role}
                  </span>
                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>

                {/* Expertise Chips */}
                <div className="space-y-1.5 pt-3 border-t border-charcoal-200 dark:border-charcoal-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-500 dark:text-charcoal-400 block">
                    Key Specialties:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map(skill => (
                      <span
                        key={skill}
                        className="text-[10px] bg-cream-200/80 dark:bg-charcoal-800 text-charcoal-800 dark:text-cream-200 px-2 py-0.5 border border-charcoal-300 dark:border-charcoal-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guild & Apprenticeship Callout (Rule 32) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 bg-forest-950 text-cream-50 border border-forest-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <span className="badge-swahili">Mafunzo ya Useremala</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream-50">
              Passionate About Woodcraft? Join the Kiswaga Guild.
            </h3>
            <p className="text-xs text-cream-300 font-light leading-relaxed">
              We run active apprentice mentorship programs and hire experienced sawmill operators, wood technologists, and senior joiners.
            </p>
          </div>
          <button
            onClick={() => navigateTo('careers')}
            className="btn-gold text-xs px-8 py-4 shrink-0"
          >
            <span>Explore Careers & Apprenticeships</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

    </div>
  );
};
