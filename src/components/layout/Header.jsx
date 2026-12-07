import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { HEADER_NAV_LINKS } from '../../data/navigation';

/**
 * Sticky responsive navigation header with mobile hamburger drawer.
 */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <div className="container-page h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Logo />

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {HEADER_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 text-sm font-medium text-brand-text hover:text-brand-blue rounded-lg hover:bg-brand-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm" href="#dashboard">
            Live Preview
          </Button>
          <Button variant="primary" size="sm" href="#cta">
            Get Started
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Mobile: Get Started CTA + Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Button variant="primary" size="sm" href="#cta">
            Get Started
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-brand-navy hover:bg-brand-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden bg-white border-t border-slate-200 shadow-lg"
        >
          <nav
            aria-label="Mobile Navigation"
            className="container-page py-4 flex flex-col gap-1"
          >
            {HEADER_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3.5 py-3 text-base font-medium text-brand-text hover:text-brand-blue hover:bg-brand-light rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <Button
                variant="secondary"
                size="md"
                href="#dashboard"
                onClick={handleNavClick}
                className="w-full"
              >
                Explore Sample Dashboard
              </Button>
              <Button
                variant="primary"
                size="md"
                href="#cta"
                onClick={handleNavClick}
                className="w-full"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
