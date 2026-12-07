import React from 'react';
import {
  Sparkles,
  FolderKanban,
  CheckCircle2,
  Building2,
  PlugZap,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import FeatureCard from '../ui/FeatureCard';
import { BENEFITS_LIST } from '../../data/features';

const BENEFIT_ICONS = {
  Sparkles,
  FolderKanban,
  CheckCircle2,
  Building2,
  PlugZap,
  TrendingUp,
};

/**
 * 6 benefit cards focusing on business outcomes rather than technical specs.
 */
export default function BenefitsSection() {
  return (
    <section
      id="why-bizmate"
      className="bg-brand-light py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Why BizMate?"
          title="Why Choose BizMate Invoice?"
          subtitle="Built to reduce manual invoicing friction, improve accuracy, and keep every business entity organized in one smart platform."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {BENEFITS_LIST.map((benefit) => (
            <FeatureCard
              key={benefit.id}
              icon={BENEFIT_ICONS[benefit.icon]}
              title={benefit.title}
              description={benefit.description}
              accent={benefit.id === 'better-invoice-accuracy' ? 'green' : 'blue'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
