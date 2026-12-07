import React from 'react';
import { ArrowRight, MonitorPlay, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Final CTA band with dark navy (#102A43) background.
 */
export default function CTASection() {
  return (
    <section id="cta" className="bg-brand-navy py-16 sm:py-24 text-white">
      <div className="container-page">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full bg-white/10 text-blue-200 border border-white/15 mb-5">
            Your Business. Simplified.
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
            Make Digital Invoicing Easier With BizMate.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Bring your digital invoicing workflow into one simple platform.
            Create, validate and manage your invoices with confidence.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Button variant="primary" size="lg" href="#how-it-works">
              Get Started
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button variant="outlineLight" size="lg" href="#dashboard">
              <MonitorPlay className="w-4 h-4" aria-hidden="true" />
              Book a Free Demo
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-green" aria-hidden="true" />
              Everything Your Business Needs. One Smart Platform.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-green" aria-hidden="true" />
              Sandbox &amp; Production Ready Architecture
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
