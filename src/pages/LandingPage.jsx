import React, { useEffect } from 'react';
import Hero from '../components/aeonovx/Hero';
import OversizedWord from '../components/aeonovx/OversizedWord';
import Philosophy from '../components/aeonovx/Philosophy';
import Header from '../components/aeonovx/Header';
import Manifesto from '../components/aeonovx/Manifesto'; // New Component
import IntelligenceStack from '../components/aeonovx/IntelligenceStack';
import Platforms from '../components/aeonovx/Platforms';
import Research from '../components/aeonovx/Research';
import ForwardVision from '../components/aeonovx/ForwardVision';
import Footer from '../components/aeonovx/Footer';

const LandingPage = () => {
  
  useEffect(() => {
    // Reset scroll on load
    window.scrollTo(0, 0);
      <Header />
  }, []);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      <Hero />
      <OversizedWord word="INTELLIGENCE" />
      <Philosophy />
      <Manifesto /> 
      <OversizedWord word="ARCHITECTURE" />
      <IntelligenceStack />
      <OversizedWord word="SYSTEMS" />
      <Platforms />
      <OversizedWord word="INFRASTRUCTURE" />
      <Research />
      <ForwardVision />
      <Footer />
    </div>
  );
};

export default LandingPage;
