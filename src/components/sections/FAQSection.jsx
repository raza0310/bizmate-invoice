import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { FAQ_ITEMS } from '../../data/faq';

/**
 * Interactive 10-question FAQ accordion component.
 */
export default function FAQSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Support & Answers"
          title="Frequently Asked Questions"
          subtitle="Clear, straightforward answers about BizMate Invoice workflows, sandbox testing, integrations, and multi-company support."
        />

        <div className="mt-12 max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const btnId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-brand-blue/40 bg-brand-light/40 shadow-card'
                    : 'border-slate-200/80 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-2xl"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded-md shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-brand-navy">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-blue' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-5 sm:px-6 pb-5 pt-0.5 pl-[3.25rem] sm:pl-[3.5rem]"
                  >
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
