import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import TrustStrip from './components/sections/TrustStrip';
import FeatureSection from './components/sections/FeatureSection';
import DashboardShowcase from './components/sections/DashboardShowcase';
import HowItWorks from './components/sections/HowItWorks';
import AudienceSection from './components/sections/AudienceSection';
import IntegrationSection from './components/sections/IntegrationSection';
import BenefitsSection from './components/sections/BenefitsSection';
import FAQSection from './components/sections/FAQSection';
import CTASection from './components/sections/CTASection';

/**
 * BizMate Invoice single-page SaaS landing page containing all 12 sections.
 */
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-text">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <FeatureSection />
        <DashboardShowcase />
        <HowItWorks />
        <AudienceSection />
        <IntegrationSection />
        <BenefitsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
