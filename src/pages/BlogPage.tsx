import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { blogArticlesList } from '../data/blogData';
import { BookOpen, Clock, Calendar, ArrowRight, User, Sparkles } from 'lucide-react';

interface BlogPageProps {
  navigateTo: (page: PageId, params?: Record<string, string>) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Timber Tips',
    'Construction',
    'Furniture',
    'Wood Care',
    'Forestry',
    'Industry News'
  ];

  const featuredArticle = blogArticlesList[0];
  const remainingArticles = blogArticlesList.slice(1);

  const filteredRemaining = remainingArticles.filter(a =>
    selectedCategory === 'All' || a.category === selectedCategory
  );

  return (
    <div className="space-y-24">
      
      {/* Hero */}
      <PageHero
        badge="The Timber Journal"
        swahiliBadge="Jarida la Elimu ya Mbao"
        title="The Timber Journal: Architectural Knowledge & Wood Science"
        subtitle="Insights on hardwood specification, kiln drying thermodynamics, and tropical design."
        description="Written by our senior timber engineers, wood technologists, and master sawyers to guide architects, interior designers, and construction professionals across East Africa."
        bgImage="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80"
        navigateTo={navigateTo}
        breadcrumbs={[
          { label: 'Resources' },
          { label: 'Timber Journal' }
        ]}
      />

      {/* Featured Editorial Story (Rule 31) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          onClick={() => navigateTo('blog-details')}
          className="glass-card overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-2xl group cursor-pointer grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-auto overflow-hidden bg-charcoal-950">
            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-charcoal-950/85 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-wood-500/40">
              FEATURED ESSAY • {featuredArticle.category}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-charcoal-500 dark:text-cream-400 font-mono">
                <span className="flex items-center gap-1"><Calendar size={12} /> {featuredArticle.publishDate}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {featuredArticle.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50 group-hover:text-wood-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                {featuredArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-charcoal-600 dark:text-cream-300 font-light leading-relaxed">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={featuredArticle.author.avatar}
                  alt={featuredArticle.author.name}
                  className="w-9 h-9 rounded-full object-cover border border-amber-400"
                />
                <div>
                  <span className="text-xs font-bold text-charcoal-900 dark:text-cream-50 block">{featuredArticle.author.name}</span>
                  <span className="text-[10px] text-charcoal-500 dark:text-charcoal-400">{featuredArticle.author.role}</span>
                </div>
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Article <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills & Journal Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-200 dark:border-charcoal-800 pb-4">
          <div className="space-y-1">
            <span className="badge-swahili">Makala Zote</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 dark:text-cream-50">
              All Timber Journal Articles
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

        {/* Grid of Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredRemaining.map(article => (
            <div
              key={article.id}
              onClick={() => navigateTo('blog-details')}
              className="glass-card overflow-hidden border border-charcoal-200 dark:border-charcoal-800 shadow-xl group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden bg-charcoal-950">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-charcoal-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase font-mono font-bold text-amber-400 border border-wood-500/40">
                  {article.category}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-charcoal-500 dark:text-charcoal-400 font-mono">
                    <span>{article.publishDate}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-charcoal-900 dark:text-cream-50 group-hover:text-wood-600 dark:group-hover:text-amber-400 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-charcoal-600 dark:text-cream-300 font-light line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal-200 dark:border-charcoal-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-wood-600 dark:text-amber-400">
                  <span>Read Article</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
