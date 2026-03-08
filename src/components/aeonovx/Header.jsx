import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Products', href: '/#products' },
    { name: 'About', href: '/#about' },
    { name: 'Contact', href: '/#contact' }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 bg-background border-b border-border">
        <div className="flex justify-between items-center max-w-[1400px] mx-auto">
          {/* Logo */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-4 z-50 relative group">
            <div className="w-4 h-4 bg-foreground transition-transform duration-300 group-hover:rotate-90"></div>
            <span className="text-lg font-mono font-medium tracking-tight text-foreground uppercase">AeonovX</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-12 font-mono text-sm uppercase tracking-widest">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors relative before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-px before:bg-foreground hover:before:w-full before:transition-all before:duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50 relative w-8 h-8 flex flex-col justify-center items-center"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className={`w-full h-px bg-foreground transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[1px]' : 'mb-2'}`}></div>
            <div className={`w-full h-px bg-foreground transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[1px]' : ''}`}></div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center border-b border-border"
          >
            <nav className="flex flex-col items-center gap-12 pt-20">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-serif text-foreground hover:opacity-50 transition-opacity"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
