import React from 'react';

/**
 * Reusable rounded card with subtle shadow and smooth hover elevation.
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  accent = 'blue',
  className = '',
}) {
  const iconWrapClasses =
    accent === 'green'
      ? 'bg-brand-green/10 text-brand-green border-brand-green/15'
      : 'bg-brand-blue/10 text-brand-blue border-brand-blue/15';

  return (
    <article
      className={`group relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-cardHover hover:border-brand-blue/30 flex flex-col ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shrink-0 ${iconWrapClasses}`}
        >
          {Icon && <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />}
        </div>
        {badge && (
          <span className="text-[11px] font-medium text-brand-muted bg-brand-light border border-slate-200/80 px-2.5 py-0.5 rounded-full whitespace-nowrap">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-brand-navy leading-snug group-hover:text-brand-blue transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-sm text-brand-muted leading-relaxed">
        {description}
      </p>
    </article>
  );
}
