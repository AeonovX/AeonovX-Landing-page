import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-background text-foreground border-t border-border">
      <div className="max-w-[1400px] mx-auto border-x border-border grid grid-cols-1 md:grid-cols-12 min-h-[40vh]">

        {/* Left Column: Company Info */}
        <div className="md:col-span-4 p-6 md:p-12 border-b md:border-b-0 md:border-r border-border flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-4 h-4 bg-foreground"></div>
              <h2 className="text-xl font-mono font-medium tracking-tight uppercase">AeonovX</h2>
            </div>

            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-12">
              Digital Innovation Lab
            </p>
          </div>

          <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest space-y-2">
            <p>AeonovX SIA</p>
            <p>Reg. No. 40203665505</p>
            <p>Riga, Latvia, EU</p>
          </div>
        </div>

        {/* Middle Section: Links */}
        <div className="md:col-span-4 p-6 md:p-12 border-b md:border-b-0 md:border-r border-border">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-8">Index</p>
          <ul className="space-y-4 font-serif text-lg">
            <li><Link to="/#products" className="hover:opacity-50 transition-opacity">Products</Link></li>
            <li><Link to="/#about" className="hover:opacity-50 transition-opacity">About</Link></li>
            <li><Link to="/#contact" className="hover:opacity-50 transition-opacity">Contact</Link></li>
          </ul>
        </div>

        {/* Right Section: Legal */}
        <div className="md:col-span-4 p-6 md:p-12 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-8">Legal / Compliance</p>
            <ul className="space-y-4 text-sm text-foreground">
              <li><Link to="/privacy-policy" className="hover:underline underline-offset-4 decoration-border">Privacy Policy</Link></li>
              <li><Link to="/terms-of-use" className="hover:underline underline-offset-4 decoration-border">Terms of Use</Link></li>
              <li><Link to="/cookie-notice" className="hover:underline underline-offset-4 decoration-border">Cookie Policy</Link></li>
              <li><Link to="/legal-notice" className="hover:underline underline-offset-4 decoration-border">Legal Notice</Link></li>
            </ul>
          </div>

          <div className="mt-12 font-mono text-[10px] text-muted-foreground uppercase tracking-widest space-y-2">
            <p>&copy; 2026 AeonovX SIA</p>
            <p>All rights reserved</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
