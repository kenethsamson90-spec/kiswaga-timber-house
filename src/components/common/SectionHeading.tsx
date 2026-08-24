import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  swahiliBadge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  swahiliBadge,
  title,
  subtitle,
  centered = false,
  dark = false,
}) => {
  return (
    <div className={`space-y-3 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      <div className={`flex flex-wrap items-center gap-2 ${centered ? 'justify-center' : ''}`}>
        {swahiliBadge && (
          <span className="badge-swahili">
            {swahiliBadge}
          </span>
        )}
        {badge && (
          <span className="text-xs uppercase tracking-widest font-bold text-wood-600 dark:text-amber-400">
            {badge}
          </span>
        )}
      </div>

      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight ${
        dark ? 'text-cream-50' : 'text-charcoal-900 dark:text-cream-50'
      }`}>
        {title}
      </h2>

      {subtitle && (
        <p className={`text-xs sm:text-sm font-light leading-relaxed ${
          dark ? 'text-cream-300' : 'text-charcoal-600 dark:text-cream-300'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
