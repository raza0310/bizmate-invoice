import React from 'react';
import Logo from '../ui/Logo';
import { BRAND, FOOTER_COLUMNS } from '../../data/navigation';

/**
 * Brand footer with four structured navigation columns and compliance notice.
 */
export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Logo showTagline />
            <p className="mt-4 text-sm text-brand-muted leading-relaxed max-w-xs">
              {BRAND.productTagline} A smarter way to create, validate and manage
              electronic invoices for modern Pakistani businesses.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light border border-slate-200/80 text-xs font-medium text-brand-navy">
              <span className="w-2 h-2 rounded-full bg-brand-green" aria-hidden="true" />
              <span>Sandbox &amp; Production Workflow Ready</span>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold tracking-wider text-brand-navy uppercase mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-brand-muted hover:text-brand-blue transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Compliance Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-brand-text font-medium">{BRAND.copyright}</p>
            <p className="text-xs text-brand-muted max-w-2xl">
              Note: Interface metrics and invoice records shown on this page are
              illustrative sample data for product demonstration. BizMate Invoice
              is an independent software platform and is not officially endorsed
              by FBR.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs font-medium text-brand-muted shrink-0">
            <a href="#faq" className="hover:text-brand-blue transition-colors">
              Platform FAQ
            </a>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <a href="#how-it-works" className="hover:text-brand-blue transition-colors">
              Workflow Guide
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
