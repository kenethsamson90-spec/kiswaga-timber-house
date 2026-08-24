import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { blogArticlesList } from '../data/blogData';
import { Calendar, Clock, User, Share2, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';

interface BlogDetailsPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const BlogDetailsPage: React.FC<BlogDetailsPageProps> = ({ navigateTo }) => {
  const article = blogArticlesList[0];

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge={`The Timber Journal • ${article.category}`}
        swahiliBadge="Makala ya Kina"
        title={article.title}
        subtitle={`Published by ${article.author.name} (${article.author.role}) on ${article.publishDate}`}
        bgImage={article.image}
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Journal', pageId: 'blog' },
          { label: 'Architects Guide' }
        ]}
      />

      {/* Article Body & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Article Text (8 cols) */}
          <div className="lg:col-span-8 space-y-8 text-charcoal-800 dark:text-cream-100 leading-relaxed font-light">
            
            {/* Lead Excerpt */}
            <p className="text-base sm:text-lg font-serif italic text-charcoal-900 dark:text-cream-50 border-l-4 border-amber-500 pl-4 py-1 leading-relaxed">
              {article.excerpt}
            </p>

            {/* Paragraphs */}
            {article.content.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base leading-relaxed">
                {p}
              </p>
            ))}

            {/* Visual Image in Article */}
            <div className="my-8 border border-charcoal-300 dark:border-charcoal-700 overflow-hidden shadow-2xl space-y-2">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
                alt="African Teak wood grain"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <span className="text-[11px] text-charcoal-500 dark:text-charcoal-400 font-mono block px-4 pb-2 italic">
                Fig 1.1: Dense cellular pore structure of kiln-dried African Teak (Mninga) providing natural moisture resistance.
              </span>
            </div>

            {/* Key Takeaways Box */}
            <div className="p-6 sm:p-8 bg-forest-950 text-cream-50 border border-forest-800 space-y-4 shadow-xl">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-400 font-mono block">
                Key Architectural Takeaways:
              </span>
              <div className="space-y-2.5">
                {article.keyTakeaways.map(t => (
                  <div key={t} className="flex items-start gap-2.5 text-xs text-cream-200">
                    <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar: Author & Related Articles (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Author Profile */}
            <div className="glass-card p-6 border border-charcoal-200 dark:border-charcoal-800 space-y-4 shadow-xl">
              <div className="flex items-center gap-4">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h4 className="text-base font-serif font-bold text-charcoal-900 dark:text-cream-50">
                    {article.author.name}
                  </h4>
                  <span className="text-xs text-wood-700 dark:text-wood-400 block font-medium">
                    {article.author.role}
                  </span>
                </div>
              </div>
              <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                Consults with architectural studios across Tanzania and Kenya on structural timber mechanics, kiln schedules, and tropical hardwood specifications.
              </p>
            </div>

            {/* Quick Timber Calculator Widget */}
            <div className="p-6 bg-charcoal-950 text-cream-50 border border-wood-500/40 space-y-4 shadow-xl">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-widest block font-mono">
                Interactive Tool
              </span>
              <h4 className="text-lg font-serif font-bold text-cream-50">
                Calculate Timber Volume & Weight
              </h4>
              <p className="text-xs text-cream-300 font-light">
                Use our instant calculator to estimate cubic meters ($m^3$) and board feet for your bill of quantities.
              </p>
              <button
                onClick={() => navigateTo('home')}
                className="btn-gold w-full text-xs py-3 flex items-center justify-center gap-1.5"
              >
                <span>Launch Timber Calculator</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
