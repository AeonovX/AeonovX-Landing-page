import React from 'react';
import Header from './Header';
import Footer from './Footer';

/**
 * A consistent layout wrapper for all legal documents.
 */
const LegalPageLayout = ({ title, effectiveDate, children }) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col">
      <Header />
      <main className="flex-grow pt-32 pb-24 px-6 md:px-12 lg:px-24">
        <article className="max-w-3xl mx-auto">
          <header className="mb-16 border-b border-white/10 pb-8">
            <h1 className="text-4xl md:text-5xl font-serif mb-4">{title}</h1>
            {effectiveDate && (
              <p className="text-white/50 text-sm tracking-wider uppercase">
                Effective: {effectiveDate}
              </p>
            )}
          </header>
          
          <div className="prose prose-invert prose-p:text-white/70 prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-white prose-a:text-white prose-a:underline-offset-4 hover:prose-a:text-white/70 max-w-none">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default LegalPageLayout;
