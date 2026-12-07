import React from 'react';

/**
 * Reusable brand button / anchor CTA component supporting smooth section scroll.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.99] whitespace-nowrap';

  const variantClasses = {
    primary:
      'bg-brand-blue text-white hover:bg-brand-blueDark shadow-sm hover:shadow-md',
    secondary:
      'bg-white text-brand-navy border border-slate-200 hover:border-brand-blue/40 hover:bg-brand-light shadow-sm',
    navy:
      'bg-brand-navy text-white hover:bg-slate-800 shadow-sm',
    outlineLight:
      'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/60',
    ghost:
      'bg-transparent text-brand-text hover:text-brand-blue hover:bg-brand-light',
  };

  const sizeClasses = {
    sm: 'text-xs sm:text-sm px-3.5 py-2',
    md: 'text-sm px-5 py-2.5',
    lg: 'text-sm sm:text-base px-6 py-3.5',
  };

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.md} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
