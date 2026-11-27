import React, { useEffect } from 'react';
import Header from '../components/aeonovx/Header';
import Hero from '../components/aeonovx/Hero';
import About from '../components/aeonovx/About';
import Products from '../components/aeonovx/Products';
import Contact from '../components/aeonovx/Contact';
import Footer from '../components/aeonovx/Footer';

const LandingPage = () => {

  useEffect(() => {
    // Reset scroll on load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background text-foreground font-sans relative min-h-screen">
      <Header />
      <main className="relative z-10 pt-20"> {/* Offset for header */}
        <Hero />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
