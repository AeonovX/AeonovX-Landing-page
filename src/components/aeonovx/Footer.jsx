import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black py-20 px-6 md:px-20 border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 mb-20">

        {/* Left Column: Company Info */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-medium tracking-tight mb-1">AeonovX</h2>
            <p className="text-white/50 text-sm">Digital Innovation Lab</p>
          </div>

          <div className="text-white/50 text-sm space-y-1">
            <p>AeonovX SIA</p>
            <p>Registration No. 40203665505</p>
            <p>Riga, Latvia</p>
          </div>
        </div>

        {/* Right Section: Links */}
        <div className="flex gap-16 md:gap-32">
          {/* Main Links */}
          <div>
            <ul className="space-y-4 text-sm z-10 relative">
              <li><Link to="/#products" className="hover:text-white/70 transition-colors">Products</Link></li>
              <li><Link to="/#about" className="hover:text-white/70 transition-colors">About</Link></li>
              <li><Link to="/#contact" className="hover:text-white/70 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <ul className="space-y-4 text-sm text-white/50 z-10 relative">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link to="/cookie-notice" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/legal-notice" className="hover:text-white transition-colors">Legal Notice</Link></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bottom Legal String */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 gap-4">
        <p>&copy; 2026 AeonovX SIA. All rights reserved.</p>
        <p>Built in Riga. Thinking about everywhere.</p>
      </div>
    </footer>
  );
};

export default Footer;
