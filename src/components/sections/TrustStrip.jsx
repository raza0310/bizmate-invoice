import React from 'react';
import { FileText, ArrowLeftRight, Building2, Webhook } from 'lucide-react';
import { TRUST_CAPABILITIES } from '../../data/features';

const ICON_MAP = {
  FileText,
  ArrowLeftRight,
  Building2,
  Webhook,
};

/**
 * Trust strip highlighting core platform capabilities without unverified partner logos.
 */
export default function TrustStrip() {
  return (
    <section
      aria-label="Platform Capabilities"
      className="bg-white border-b border-slate-200/70"
    >
      <div className="container-page py-10 sm:py-12">
        <p className="text-center text-xs sm:text-sm font-semibold uppercase tracking-wider text-brand-muted mb-7">
          Built for Modern Pakistani Businesses
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_CAPABILITIES.map((cap) => {
            const Icon = ICON_MAP[cap.icon];
            return (
              <div
                key={cap.id}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-brand-light/60 px-4 py-3.5 transition-colors hover:border-brand-blue/30 hover:bg-brand-light"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-brand-blue shrink-0">
                  {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-brand-navy">
                    {cap.label}
                  </h3>
                  <p className="text-xs text-brand-muted">{cap.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
