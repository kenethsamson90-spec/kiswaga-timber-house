import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { PageId } from '../../types';

interface PageHeroProps {
  badge?: string;
  swahiliBadge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  bgImage?: string;
  navigateTo?: (page: PageId) => void;
  breadcrumbs?: { label: string; pageId?: PageId }[];
  actions?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  swahiliBadge,
  title,
  subtitle,
  description,
  bgImage = 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1600&q=80',
  navigateTo,
  breadcrumbs = [],
  actions,
}) => {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-charcoal-950 text-cream-50 border-b border-charcoal-800">
      
      {/* Cinematic Background Image with Editorial Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-center filter brightness-[0.45] scale-105 animate-pulse-subtle"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Breadcrumb Trail */}
        {breadcrumbs.length > 0 && navigateTo && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-cream-400 font-sans tracking-wide">
            <button
              onClick={() => navigateTo('home')}
              className="hover:text-amber-400 flex items-center gap-1 transition-colors"
            >
              <Home size={13} />
              <span>Home</span>
            </button>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight size={12} className="text-charcoal-500" />
                {crumb.pageId ? (
                  <button
                    onClick={() => navigateTo(crumb.pageId!)}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-amber-400 font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          {swahiliBadge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-semibold uppercase tracking-wider">
              {swahiliBadge}
            </span>
          )}
          {badge && (
            <span className="text-xs uppercase tracking-widest font-bold text-wood-300">
              {badge}
            </span>
          )}
        </div>

        {/* Massive Headline */}
        <div className="space-y-3 max-w-4xl">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-cream-50 leading-[1.08] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg sm:text-xl font-serif italic text-amber-300/90 font-light">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="text-sm sm:text-base text-cream-200 font-light leading-relaxed max-w-3xl pt-2">
              {description}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        {actions && (
          <div className="pt-4 flex flex-wrap items-center gap-4">
            {actions}
          </div>
        )}

      </div>
    </section>
  );
};
