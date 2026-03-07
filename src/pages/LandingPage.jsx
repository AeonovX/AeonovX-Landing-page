import React, { useEffect } from 'react';
import Header from '../components/aeonovx/Header';
import Hero from '../components/aeonovx/Hero';
import BeliefStatement from '../components/aeonovx/BeliefStatement';
import About from '../components/aeonovx/About';
import ProductsEntrance from '../components/aeonovx/ProductsEntrance';
import Products from '../components/aeonovx/Products';
import Philosophy from '../components/aeonovx/Philosophy';
import CredibilityStrip from '../components/aeonovx/CredibilityStrip';
import Contact from '../components/aeonovx/Contact';
import Footer from '../components/aeonovx/Footer';

const LandingPage = () => {

  useEffect(() => {
    // Reset scroll on load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black font-sans relative">
      {/* Global Film Grain Overlay */}
      <div className="fixed -inset-[50%] bg-noise opacity-[0.03] pointer-events-none z-[9999] animate-noise"></div>

      <Header />
      <main className="relative z-10">
        <Hero />
        <BeliefStatement />
        <About />
        <ProductsEntrance />
        <Products />
        <Philosophy />
        <CredibilityStrip />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
