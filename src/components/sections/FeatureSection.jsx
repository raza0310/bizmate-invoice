import React from 'react';
import {
  GitCompareArrows,
  ShieldCheck,
  Building2,
  Database,
  Webhook,
  Layers,
  FileSpreadsheet,
  FlaskConical,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import FeatureCard from '../ui/FeatureCard';
import { FEATURES_LIST } from '../../data/features';

const FEATURE_ICONS = {
  GitCompareArrows,
  ShieldCheck,
  Building2,
  Database,
  Webhook,
  Layers,
  FileSpreadsheet,
  FlaskConical,
};

/**
 * 8-card feature grid showcasing BizMate Invoice core capabilities.
 */
export default function FeatureSection() {
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Everything You Need for Digital Invoicing"
          subtitle="Powerful tools to simplify invoice creation, validation, submission and management."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURES_LIST.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={FEATURE_ICONS[feature.icon]}
              title={feature.title}
              description={feature.description}
              accent={feature.id === 'invoice-validation' || feature.id === 'sandbox-testing' ? 'green' : 'blue'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
