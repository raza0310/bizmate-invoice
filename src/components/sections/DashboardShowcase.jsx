import React, { useState, useMemo } from 'react';
import {
  Search,
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle,
  FlaskConical,
  ArrowRight,
  History,
  Filter,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { SAMPLE_COMPANIES } from '../../data/dashboardSample';

const STATUS_FILTERS = ['All', 'Submitted', 'Pending', 'Rejected'];

/**
 * Interactive frontend-only dashboard showcase using clearly marked illustrative sample data.
 */
export default function DashboardShowcase() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(
    SAMPLE_COMPANIES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const activeCompany = useMemo(
    () =>
      SAMPLE_COMPANIES.find((c) => c.id === selectedCompanyId) ||
      SAMPLE_COMPANIES[0],
    [selectedCompanyId]
  );

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCompany.invoices.filter((inv) => {
      const matchesStatus =
        statusFilter === 'All' || inv.status === statusFilter;
      const matchesSearch =
        !q ||
        inv.id.toLowerCase().includes(q) ||
        inv.buyer.toLowerCase().includes(q) ||
        inv.hsCode.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [activeCompany, searchQuery, statusFilter]);

  const statusBadge = (status) => {
    if (status === 'Submitted') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-green/10 text-brand-green">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Submitted
        </span>
      );
    }
    if (status === 'Pending') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200/80">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          Pending
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200/80">
        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
        Rejected
      </span>
    );
  };

  return (
    <section
      id="dashboard"
      className="bg-brand-light py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Product Dashboard"
          title="Take Control of Your Digital Invoicing"
          subtitle="A centralized dashboard that gives you better visibility into your invoicing operations."
        />

        {/* Interactive Mockup Container */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-dashboard overflow-hidden">
          {/* Mockup Header: Company Selector + Environment Indicator */}
          <div className="bg-brand-navy px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-white">
                <Building2 className="w-5 h-5 text-blue-300" aria-hidden="true" />
                <label
                  htmlFor="company-selector"
                  className="text-xs font-medium text-slate-300 uppercase tracking-wider"
                >
                  Company Selector:
                </label>
              </div>
              <select
                id="company-selector"
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="bg-slate-800 text-white text-sm font-medium rounded-lg border border-slate-600 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                {SAMPLE_COMPANIES.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    {comp.name}
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-300 hidden sm:inline">
                {activeCompany.ntn} &bull; {activeCompany.sector}
              </span>
            </div>

            <div className="flex items-center gap-2.5 self-start md:self-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-emerald-300 border border-white/15">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                Interactive Sample Data (Illustrative Only)
              </span>
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Invoice Overview KPIs */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-brand-navy">
                  Invoice Overview &amp; Status
                </h3>
                <span className="text-xs text-brand-muted">
                  Sample values for {activeCompany.name}
                </span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-200/80 bg-brand-light/50 p-4">
                  <p className="text-xs font-medium text-brand-muted">
                    Total Invoices
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-brand-navy">
                    {activeCompany.metrics.total}
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Sample monthly register
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <p className="text-xs font-medium text-brand-muted">
                    Submitted Invoices
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-brand-green">
                    {activeCompany.metrics.submitted}
                  </p>
                  <p className="mt-1 text-xs text-brand-green font-medium">
                    Queued / Logged in sample
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <p className="text-xs font-medium text-brand-muted">
                    Pending Invoices
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-amber-600">
                    {activeCompany.metrics.pending}
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Awaiting pre-submission review
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <p className="text-xs font-medium text-brand-muted">
                    Rejected Invoices
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-rose-600">
                    {activeCompany.metrics.rejected}
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Flagged for field correction
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sample invoice #, buyer, or HS Code..."
                  aria-label="Search sample invoices"
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-white text-brand-text placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                />
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter invoices by status"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted mr-1">
                  <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                  Status:
                </span>
                {STATUS_FILTERS.map((status) => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-brand-blue text-white'
                          : 'bg-brand-light text-brand-text hover:bg-slate-200/70'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Grid: Recent Transactions Table + Submission History */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Recent Transactions */}
              <div className="lg:col-span-8 rounded-xl border border-slate-200/90 overflow-hidden bg-white">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-brand-navy">
                    Recent Transactions
                  </h4>
                  <span className="text-xs text-brand-muted">
                    Showing {filteredInvoices.length} sample record
                    {filteredInvoices.length === 1 ? '' : 's'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-brand-muted bg-slate-50/50">
                        <th className="py-2.5 px-4">Invoice #</th>
                        <th className="py-2.5 px-4">Buyer (Sample)</th>
                        <th className="py-2.5 px-4">HS Code</th>
                        <th className="py-2.5 px-4">Amount</th>
                        <th className="py-2.5 px-4">Environment</th>
                        <th className="py-2.5 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {filteredInvoices.length > 0 ? (
                        filteredInvoices.map((inv) => (
                          <tr
                            key={inv.id}
                            className="hover:bg-brand-light/40 transition-colors"
                          >
                            <td className="py-3 px-4 font-semibold text-brand-navy whitespace-nowrap">
                              <div>{inv.id}</div>
                              <div className="text-[11px] font-normal text-brand-muted">
                                {inv.date}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-brand-text">
                              {inv.buyer}
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-brand-muted whitespace-nowrap">
                              {inv.hsCode}
                            </td>
                            <td className="py-3 px-4 font-semibold text-brand-navy whitespace-nowrap">
                              {inv.amount}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-0.5 rounded text-[11px] font-medium ${
                                  inv.env === 'Sandbox'
                                    ? 'bg-slate-100 text-slate-700'
                                    : 'bg-blue-50 text-brand-blue'
                                }`}
                              >
                                {inv.env}
                              </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              {statusBadge(inv.status)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-8 px-4 text-center text-sm text-brand-muted"
                          >
                            No sample invoices match your current search or filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Submission History Log */}
              <div className="lg:col-span-4 rounded-xl border border-slate-200/90 bg-white flex flex-col">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-brand-navy flex items-center gap-1.5">
                    <History className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                    Submission History
                  </h4>
                  <span className="text-[11px] text-brand-muted">Sample Log</span>
                </div>

                <div className="p-4 space-y-4 flex-1">
                  {activeCompany.submissionHistory.map((item, idx) => (
                    <div
                      key={`${item.ref}-${idx}`}
                      className="flex items-start gap-3 pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0"
                    >
                      <span
                        className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${
                          item.type === 'success'
                            ? 'bg-brand-green'
                            : item.type === 'pending'
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-brand-navy">
                            {item.ref}
                          </span>
                          <span className="text-[11px] text-brand-muted">
                            &bull; {item.time}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-brand-muted leading-relaxed">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-4 py-3 bg-brand-light/70 border-t border-slate-200/70 text-[11px] text-brand-muted">
                  Demo preview only. Live connectivity requires configured integration credentials.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section CTA */}
        <div className="mt-10 text-center">
          <Button variant="primary" size="lg" href="#features">
            Explore Features
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
