import React from 'react';
import { Store, Factory, Truck, Briefcase, Building } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import FeatureCard from '../ui/FeatureCard';
import { AUDIENCE_CARDS } from '../../data/features';

const AUDIENCE_ICONS = {
  Store,
  Factory,
  Truck,
  Briefcase,
  Building,
};

/**
 * 5 audience cards tailored for Pakistani commercial sectors.
 */
export default function AudienceSection() {
  return (
    <section
      id="who-its-for"
      className="bg-brand-light py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Who Is It For?"
          title="Designed for Businesses Like Yours"
          subtitle="Whether you run a single retail outlet or oversee multi-entity enterprise billing, BizMate Invoice adapts to your workflow."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {AUDIENCE_CARDS.map((audience) => (
            <FeatureCard
              key={audience.id}
              icon={AUDIENCE_ICONS[audience.icon]}
              title={audience.title}
              description={audience.description}
              badge={audience.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
