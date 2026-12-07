import React from 'react';
import {
  UserPlus,
  Settings2,
  FilePlus2,
  Send,
  LayoutDashboard,
  FlaskConical,
  ShieldAlert,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { HOW_IT_WORKS_STEPS } from '../../data/features';

const STEP_ICONS = {
  UserPlus,
  Settings2,
  FilePlus2,
  Send,
  LayoutDashboard,
};

/**
 * 5-step process section: horizontal flow on desktop, vertical timeline on mobile.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="Get Started in Five Simple Steps"
          subtitle="A clear, structured workflow separating your BizMate workspace setup and sandbox testing from configured external FBR submissions."
        />

        {/* Desktop Horizontal Process (lg+) & Mobile/Tablet Vertical Timeline */}
        <div className="mt-14 relative">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-slate-200"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-5 relative">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[item.icon];
              const isLast = idx === HOW_IT_WORKS_STEPS.length - 1;
              return (
                <li
                  key={item.step}
                  className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-0"
                >
                  {/* Mobile Vertical Timeline Line */}
                  {!isLast && (
                    <span
                      className="lg:hidden absolute left-6 top-14 bottom-[-2rem] w-0.5 bg-slate-200"
                      aria-hidden="true"
                    />
                  )}

                  {/* Step Number Circle */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-12 h-12 lg:w-20 lg:h-20 rounded-2xl bg-white border-2 border-brand-blue/25 shadow-card flex flex-col items-center justify-center group hover:border-brand-blue transition-colors">
                      {Icon && (
                        <Icon
                          className="w-5 h-5 lg:w-6 lg:h-6 text-brand-blue"
                          aria-hidden="true"
                        />
                      )}
                      <span className="hidden lg:block text-[11px] font-bold text-brand-navy mt-1">
                        Step {item.step}
                      </span>
                    </div>
                  </div>

                  {/* Step Text Content */}
                  <div className="lg:mt-5 pt-0.5 lg:pt-0">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-blue bg-brand-light border border-slate-200/80 px-2.5 py-0.5 rounded-full mb-2">
                      <span className="lg:hidden">Step {item.step} &bull; </span>
                      {item.scope}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Workflow Clarity Callout: Sandbox vs Production & BizMate vs External FBR */}
        <div className="mt-12 rounded-2xl border border-slate-200/80 bg-brand-light p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-blue shrink-0">
              <FlaskConical className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-brand-navy">
                Distinct Sandbox &amp; Production Environments
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-brand-muted leading-relaxed">
                Test invoice structures, validation rules, and API integrations in
                an isolated sandbox environment before switching to your configured
                production setup.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-green shrink-0">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-brand-navy">
                Clear Application vs. External Submission Boundary
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-brand-muted leading-relaxed">
                BizMate manages invoice creation, pre-validation, and record
                tracking, while external submission responses depend on your
                configured FBR integration arrangement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
