import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Building2,
  FileCheck2,
  FlaskConical,
} from 'lucide-react';
import Button from '../ui/Button';
import { HERO_INDICATORS } from '../../data/features';

/**
 * Hero section with headline, primary CTAs, capability indicators,
 * and an illustrative SaaS dashboard preview mockup.
 */
export default function HeroSection() {
  const sampleActivity = [
    {
      id: 'INV-SMPL-1048',
      party: 'Al-Noor Superstore (Sample)',
      amount: 'PKR 184,500',
      status: 'Submitted',
      statusType: 'green',
    },
    {
      id: 'INV-SMPL-1047',
      party: 'City Mart Retailers (Sample)',
      amount: 'PKR 62,400',
      status: 'Pending',
      statusType: 'amber',
    },
    {
      id: 'INV-SMPL-1045',
      party: 'Metro Supply House (Sample)',
      amount: 'PKR 48,900',
      status: 'Rejected',
      statusType: 'red',
    },
  ];

  return (
    <section
      id="home"
      className="relative bg-brand-light border-b border-slate-200/70 overflow-hidden"
    >
      <div className="container-page py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-sm text-xs font-semibold text-brand-navy mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-blue" aria-hidden="true" />
              <span>Digital Invoicing. Made Simple.</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-brand-navy tracking-tight leading-[1.14]">
              Your Business. Your Invoices.{' '}
              <span className="text-brand-blue">Simplified.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-brand-text leading-relaxed max-w-xl">
              Manage your digital invoicing with BizMate Invoice. Create,
              validate and submit invoices through an integrated FBR digital
              invoicing workflow.
            </p>

            <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl">
              A simple and powerful invoicing solution designed for Pakistani
              SMEs, retailers, wholesalers, manufacturers and tax consultants.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button variant="primary" size="lg" href="#how-it-works">
                Get Started
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" href="#cta">
                <CalendarCheck className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                Book a Free Demo
              </Button>
            </div>

            {/* Three Feature Indicators */}
            <ul className="mt-8 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {HERO_INDICATORS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm font-medium text-brand-navy"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-brand-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Hero Visual: Illustrative SaaS Dashboard Mockup */}
          <div className="lg:col-span-6">
            <div
              className="bg-white rounded-2xl border border-slate-200/90 shadow-dashboard overflow-hidden"
              aria-label="Illustrative BizMate Invoice dashboard mockup"
            >
              {/* Mockup Window Top Bar */}
              <div className="px-4 sm:px-5 py-3.5 bg-brand-navy text-white flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" aria-hidden="true" />
                  <span className="ml-2 text-xs font-semibold tracking-wide text-slate-200">
                    BizMate Workspace
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-white/10 text-blue-100 border border-white/15 px-2.5 py-0.5 rounded-full">
                  <FlaskConical className="w-3 h-3 text-emerald-300" aria-hidden="true" />
                  Sandbox • Sample Data
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-4">
                {/* Company Overview Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-brand-light rounded-xl p-3.5 border border-slate-200/70">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                        Company Overview
                      </p>
                      <p className="text-sm font-bold text-brand-navy">
                        Crescent Traders (Sample Entity)
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                      Validation Ready
                    </span>
                  </div>
                </div>

                {/* 4 KPI Summary Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="rounded-xl border border-slate-200/80 p-3 bg-white">
                    <p className="text-[11px] font-medium text-brand-muted">
                      Total Invoices
                    </p>
                    <p className="mt-1 text-xl font-bold text-brand-navy">124</p>
                    <p className="mt-0.5 text-[10px] text-brand-muted">Sample count</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 p-3 bg-white">
                    <p className="text-[11px] font-medium text-brand-muted">
                      Submitted
                    </p>
                    <p className="mt-1 text-xl font-bold text-brand-green">98</p>
                    <p className="mt-0.5 text-[10px] text-brand-green">Sandbox log</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 p-3 bg-white">
                    <p className="text-[11px] font-medium text-brand-muted">
                      Pending
                    </p>
                    <p className="mt-1 text-xl font-bold text-amber-600">19</p>
                    <p className="mt-0.5 text-[10px] text-brand-muted">In review</p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 p-3 bg-white">
                    <p className="text-[11px] font-medium text-brand-muted">
                      Rejected
                    </p>
                    <p className="mt-1 text-xl font-bold text-rose-600">7</p>
                    <p className="mt-0.5 text-[10px] text-brand-muted">Needs fix</p>
                  </div>
                </div>

                {/* Invoice Status Bar */}
                <div className="rounded-xl border border-slate-200/80 p-3.5 bg-white">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-brand-navy flex items-center gap-1.5">
                      <FileCheck2 className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                      Invoice Status Breakdown (Illustrative)
                    </span>
                    <span className="text-brand-muted">Sample Batch</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <div className="bg-brand-green h-full w-[79%]" title="Submitted (Sample)" />
                    <div className="bg-amber-400 h-full w-[15%]" title="Pending (Sample)" />
                    <div className="bg-rose-500 h-full w-[6%]" title="Rejected (Sample)" />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] text-brand-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-brand-green" /> Submitted
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400" /> Pending
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" /> Rejected
                    </span>
                  </div>
                </div>

                {/* Recent Invoice Activity */}
                <div className="rounded-xl border border-slate-200/80 overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                    <span className="text-xs font-semibold text-brand-navy">
                      Recent Invoice Activity
                    </span>
                    <span className="text-[11px] font-medium text-brand-muted">
                      Illustrative Preview
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {sampleActivity.map((row) => (
                      <div
                        key={row.id}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs hover:bg-brand-light/50 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-brand-navy truncate">
                            {row.id}
                          </p>
                          <p className="text-[11px] text-brand-muted truncate">
                            {row.party}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-semibold text-brand-text hidden sm:inline">
                            {row.amount}
                          </span>
                          {row.statusType === 'green' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-brand-green/10 text-brand-green">
                              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                              {row.status}
                            </span>
                          )}
                          {row.statusType === 'amber' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/70">
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {row.status}
                            </span>
                          )}
                          {row.statusType === 'red' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-rose-50 text-rose-700 border border-rose-200/70">
                              <AlertCircle className="w-3 h-3" aria-hidden="true" />
                              {row.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
