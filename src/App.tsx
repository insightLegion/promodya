import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Estimator } from './components/Estimator';
import { TechFleet } from './components/TechFleet';
import { BrandVisionSection } from './components/BrandVisionSection';
import { WhyUs } from './components/WhyUs';
import { ContactSection } from './components/ContactSection';
import { QuoteModal } from './components/QuoteModal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState('');

  const handleOpenQuoteModal = (details?: any) => {
    if (details && typeof details === 'string') {
      setSelectedPrompt(details);
    } else if (details && details.surveyType) {
      setSelectedPrompt(
        `Survey Type: ${details.surveyType}, Land Area: ${details.acres} Acres, Approx Estimate: ₹${details.estimatedTotal?.toLocaleString(
          'en-IN'
        )}`
      );
    }
    setQuoteModalOpen(true);
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedPrompt(`I am inquiring about ${serviceName} for our land project in Raniganj / West Bengal.`);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-black font-manrope">
      {/* Top Navigation */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section matching reference aesthetic & liquid glass prompt */}
        <Hero
          onSelectPrompt={(prompt) => setSelectedPrompt(prompt)}
          onOpenQuoteModal={() => setQuoteModalOpen(true)}
        />

        {/* 2. Services & Core Capabilities (Airports, Forest Mapping, DGPS, UAV, Cadastral) */}
        <Services onSelectService={handleSelectService} />

        {/* 3. Interactive Survey Cost & Timeline Estimator */}
        <Estimator onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 4. Cutting-Edge Technology & Drone Fleet */}
        <TechFleet />

        {/* 5. Signature Brand Vision & Airport / Forest Milestones Section with Motion Animations & Video Blend */}
        <div id="vision">
          <BrandVisionSection />
        </div>

        {/* 6. Why Choose Pramodya Group */}
        <WhyUs />

        {/* 7. Headquarter Contact & Project Inquiry */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fast Consultation & Quote Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialPrompt={selectedPrompt}
      />
    </div>
  );
};

export default App;
