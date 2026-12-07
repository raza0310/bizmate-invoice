import React from 'react';
import {
  Server,
  MonitorSmartphone,
  Calculator,
  Code2,
  ArrowRight,
  Terminal,
  FlaskConical,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { INTEGRATION_SYSTEMS } from '../../data/features';

const SYSTEM_ICONS = {
  Server,
  MonitorSmartphone,
  Calculator,
  Code2,
};

/**
 * Integrations section displaying supported software categories and REST API workflow.
 * Complies with rule against displaying unverified third-party partner logos.
 */
export default function IntegrationSection() {
  return (
    <section id="integrations" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading, Description, CTA & 4 Category Cards */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Integrations"
              title="Connect With Your Existing Business Systems"
              subtitle="BizMate Invoice supports REST API-based integration workflows to connect supported business applications."
            />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INTEGRATION_SYSTEMS.map((sys) => {
                const Icon = SYSTEM_ICONS[sys.icon];
                return (
                  <div
                    key={sys.id}
                    className="group rounded-2xl border border-slate-200/80 bg-brand-light/50 p-5 shadow-card hover:bg-white hover:border-brand-blue/30 hover:shadow-cardHover transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-brand-blue flex items-center justify-center group-hover:scale-105 transition-transform">
                        {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                      </div>
                      <h3 className="text-base font-semibold text-brand-navy">
                        {sys.title}
                      </h3>
                    </div>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {sys.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" href="#how-it-works">
                Explore Integrations
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <span className="text-xs text-brand-muted">
                Supports sandbox validation prior to production configuration.
              </span>
            </div>
          </div>

          {/* Right Column: Illustrative REST API Payload Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-brand-navy text-white shadow-dashboard overflow-hidden">
              <div className="px-4 py-3 bg-slate-900/60 border-b border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <Terminal className="w-4 h-4 text-blue-400" aria-hidden="true" />
                  REST API Workflow (Illustrative)
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300">
                  <FlaskConical className="w-3 h-3" aria-hidden="true" />
                  Sandbox Schema
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed text-slate-200 overflow-x-auto">
                <div className="text-slate-400 mb-2">
                  // Sample payload structure for illustrative preview
                </div>
                <pre className="whitespace-pre text-blue-100">
{`POST /api/v1/invoices/validate
{
  "environment": "sandbox",
  "companyId": "sample-company-01",
  "invoiceRef": "INV-SMPL-1048",
  "buyer": {
    "name": "Al-Noor Superstore",
    "ntn": "Sample-NTN"
  },
  "items": [
    {
      "hsCode": "3923.1000",
      "uom": "Units",
      "quantity": 10,
      "unitPrice": 18450
    }
  ]
}`}
                </pre>
              </div>

              <div className="px-5 py-3.5 bg-slate-900/40 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span>1. Format &rarr; 2. Validate &rarr; 3. Track Status</span>
                <span className="text-emerald-400 font-medium">Sample Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
