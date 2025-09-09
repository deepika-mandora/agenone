import React from 'react';
import './App.css';
import './index.css';
import Services from './components/Services';
import TopHeader from './components/TopHeader';
import HeroSection from './components/HeroSection';
import BenefitsBand from './components/BenefitsBand';
import StatsSection from './components/StatsSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FooterSection from './components/FooterSection';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1A]">
      <TopHeader />
      <HeroSection />
      <BenefitsBand />
      <main className="bg-white">
        <Services />
      </main>
      <StatsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
}

export default App;